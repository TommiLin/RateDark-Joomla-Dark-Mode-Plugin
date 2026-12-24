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

        $side = (string) $this->params->get('side', 'right');
        if (!\in_array($side, ['right', 'left', 'off'], true)) {
            $side = 'right';
        }
        // «Выключено»: не подключаем стили и скрипт, сайт остаётся в своей цветовой схеме
        if ($side === 'off') {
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

        $replyAutoClose = (int) $this->params->get('reply_autoclose', 0);
        if ($replyAutoClose < 0) {
            $replyAutoClose = 0;
        } elseif ($replyAutoClose > 3600) {
            $replyAutoClose = 3600;
        }

        $colorSchemes = ['classic', 'jreviews', 'github', 'dracula', 'nord', 'onedark', 'tokyonight', 'catppuccin'];
        $colorScheme = (string) $this->params->get('color_scheme', 'classic');
        if (!\in_array($colorScheme, $colorSchemes, true)) {
            $colorScheme = 'classic';
        }

        $config = json_encode([
            'mode' => $this->params->get('mode', 'auto'),
            'colorScheme' => $colorScheme,
            'side' => $side,
            'size' => $size,
            'sticky' => (bool) $this->params->get('show_on_scroll', 0),
            'menuMode' => $menuMode,
            'buttonsVariant' => \in_array($this->params->get('buttons_variant', 'single'), ['single', 'compact', 'ghost', 'grid'], true) ? $this->params->get('buttons_variant', 'single') : 'single',
            'moreLabel' => Text::_('PLG_SYSTEM_RATEDARK_MORE'),
            'replyAutoClose' => $replyAutoClose,
            'cardInfoLayout' => $this->params->get('card_info_layout', 'inline') === 'below' ? 'below' : 'inline',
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
