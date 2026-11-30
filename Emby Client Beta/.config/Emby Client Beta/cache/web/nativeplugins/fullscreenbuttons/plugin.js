define(['globalize', 'apphost'], function (globalize, appHost) {
    "use strict";

    require(['css!nativeplugins/fullscreenbuttons/fullscreenbuttons.css']);
    
    let headerFullScreenButton;
    let headerExitFullScreenButton;
    let headerExitButton;

    function onFullScreenButtonClick(e) {

        appHost.setWindowState('Fullscreen');
    }

    function onExitFullScreenButtonClick(e) {

        appHost.setWindowState('Normal');
    }

    function onExitButtonClick(e) {

        appHost.exit();
    }
    
    function ensureHeaderButtons() {

        const enterFullscreen = globalize.translate('Fullscreen');
        const exitfullscreen = globalize.translate('ExitFullscreen');
        const exit = globalize.translate('Exit');

        const buttonHtml = `
        <button type="button" is="paper-icon-button-light" class="headerFullScreenButton headerButton headerSectionItem md-icon paper-icon-button-light" title="${enterFullscreen}" aria-label="${enterFullscreen}">
            fullscreen
        </button>
        <button type="button" is="paper-icon-button-light" class="headerExitFullScreenButton headerButton headerSectionItem md-icon paper-icon-button-light" title="${exitfullscreen}" aria-label="${exitfullscreen}">
            fullscreen_exit
        </button>
        <button type="button" is="paper-icon-button-light" class="headerExitButton headerButton headerSectionItem md-icon" title="${exit}" aria-label="${exit}">
            close
        </button>
    `;

        const headerRight = document.querySelector('.skinHeader .headerRight');
        if (headerRight) {

            headerFullScreenButton = headerRight.querySelector('.headerFullScreenButton');
            headerExitFullScreenButton = headerRight.querySelector('.headerExitFullScreenButton');
            headerExitButton = headerRight.querySelector('.headerExitButton');

            if (!headerFullScreenButton || !headerExitFullScreenButton || !headerExitButton) {
                headerRight.insertAdjacentHTML('beforeend', buttonHtml);

                headerFullScreenButton = headerRight.querySelector('.headerFullScreenButton');
                headerExitFullScreenButton = headerRight.querySelector('.headerExitFullScreenButton');
                headerExitButton = headerRight.querySelector('.headerExitButton');

                headerFullScreenButton.addEventListener('click', onFullScreenButtonClick);
                headerExitFullScreenButton.addEventListener('click', onExitFullScreenButtonClick);
                headerExitButton.addEventListener('click', onExitButtonClick);
            }
        }
    }

    function cleanupHeaderButtons() {

        if (headerFullScreenButton) {
            headerFullScreenButton.removeEventListener('click', onFullScreenButtonClick);
            headerFullScreenButton.remove();
            headerFullScreenButton = null;
        }

        if (headerExitButton) {
            headerExitButton.removeEventListener('click', onExitButtonClick);
            headerExitButton.remove();
            headerExitButton = null;
        }
    }
    
    function FullscreenButtonsPlugin() {

        let self = this;

        self.name = 'Fullscreen Buttons';
        self.type = 'other';
        self.id = 'fullscreenbuttons';

        window.setTimeout(ensureHeaderButtons, 3000);
    }

    return FullscreenButtonsPlugin;
});