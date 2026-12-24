<?php
defined('_JEXEC') or die;

use Joomla\CMS\Extension\PluginInterface;
use Joomla\CMS\Factory;
use Joomla\CMS\Plugin\PluginHelper;
use Joomla\DI\Container;
use Joomla\DI\ServiceProviderInterface;
use Joomla\Event\DispatcherInterface;
use Ratework\Plugin\System\Ratedark\Extension\Ratedark;

return new class () implements ServiceProviderInterface {
    public function register(Container $container): void
    {
        $container->set(PluginInterface::class, function (Container $c) {
            $plugin = new Ratedark(
                $c->get(DispatcherInterface::class),
                (array) PluginHelper::getPlugin('system', 'ratedark')
            );
            $plugin->setApplication(Factory::getApplication());

            return $plugin;
        });
    }
};
