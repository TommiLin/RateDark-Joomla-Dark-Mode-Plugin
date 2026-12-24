<?php
namespace Ratework\Plugin\System\Ratedark\Extension;

defined('_JEXEC') or die;

use Joomla\CMS\Language\Text;
use Joomla\CMS\Plugin\CMSPlugin;
use Joomla\Event\SubscriberInterface;

final class Ratedark extends CMSPlugin implements SubscriberInterface
{
    public static function getSubscribedEvents(): array
    {
        return ['onBeforeCompileHead' => 'addAssets'];
    }

    public function addAssets(): void
    {
        $app = $this->getApplication();

        // Только сайт, только HTML; кастомайзер YOOtheme не трогаем
        if (!$app->isClient('site') || $app->getDocument()->getType() !== 'html'
            || $app->getInput()->get('customizer') !== null) {
            return;
        }

        $this->loadLanguage();

        $root = \dirname(__DIR__, 2);
        $menuModes = ['item', 'item_right', 'bottom', 'hide'];
        $menuMode = (string) $this->params->get('mobile_menu', 'item');
        if (!\in_array($menuMode, $menuModes, true)) {
            $menuMode = 'item';
        }
        // Старые значения размера: compact → normal (medium), normal → big (large)
        $sizes = ['small' => 'small', 'compact' => 'medium', 'medium' => 'medium', 'normal' => 'large', 'large' => 'large'];
        $size = (string) $this->params->get('size', 'medium');
        $size = $sizes[$size] ?? 'medium';

        // Старый единый параметр rating_color продолжает работать, пока не сохранены новые
        $legacyColor = (string) $this->params->get('rating_color', '');
        $ratingLight = (string) $this->params->get('rating_color_light', $legacyColor !== '' ? $legacyColor : 'green');
        $ratingDark = (string) $this->params->get('rating_color_dark', $legacyColor !== '' ? $legacyColor : 'green');

        $config = json_encode([
            'mode' => $this->params->get('mode', 'auto'),
            'side' => $this->params->get('side', 'right'),
            'size' => $size,
            'sticky' => (bool) $this->params->get('show_on_scroll', 0),
            'menuMode' => $menuMode,
            'ratingColorLight' => $ratingLight === 'orange' ? 'orange' : 'green',
            'ratingColorDark' => $ratingDark === 'orange' ? 'orange' : 'green',
            'enlarge' => (bool) $this->params->get('enlarge', 1),
            'toggle' => Text::_('PLG_SYSTEM_RATEDARK_TOGGLE'),
        ], JSON_UNESCAPED_UNICODE);
        $doc = $app->getDocument();
        $doc->addStyleDeclaration(file_get_contents($root . '/dark.css') . "\n" . $this->params->get('css', ''));
        $doc->addScriptDeclaration('window.rateDark=' . $config . ";\n" . file_get_contents($root . '/dark.js'));
    }
}
