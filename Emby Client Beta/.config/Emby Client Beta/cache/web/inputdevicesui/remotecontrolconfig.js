/* jshint module: true */

import BaseView from 'baseView'; //// './../modules/viewmanager/BaseView.js';
import dom from 'dom';
import globalize from 'globalize';
import appRouter from 'appRouter';
import inputManager from 'inputManager';

// Version: 33
require(['css!inputdevicesui/gamepadconfig.css']);

const buttonSelectors = [
    {keyCode:   0, key: 'red',                           selectors: ['#textL13', '#lineL13',  '#CommandKeyRed' ] },
    {keyCode:   0, key: 'green',                         selectors: ['#textL13', '#lineL13',  '#CommandKeyGreen' ] },
    {keyCode:   0, key: 'yellow',                        selectors: ['#textL13', '#lineL13',  '#CommandKeyYellow' ] },
    {keyCode:   0, key: 'blue',                          selectors: ['#textL13', '#lineL13',  '#CommandKeyBlue' ] },
    {keyCode:   0, key: 'movies',                        selectors: ['#textR1',  '#lineR1_Group', '#CommandGoMovies' ] },
    {keyCode:   0, key: 'pictures',                      selectors: ['#textR1',  '#lineR1_Group', '#CommandGoPictures' ] },
    {keyCode:   0, key: 'music',                         selectors: ['#textR1',  '#lineR1_Group', '#CommandGoMusic' ] },
    {keyCode:   0, key: 'videos',                        selectors: ['#textR1',  '#lineR1_Group', '#CommandGoVideos' ] },
    {keyCode:   0, key: 'recordedtv',                    selectors: ['#textR1',  '#lineR1_Group', '#CommandGoRecordedTv' ] },
    {keyCode:   0, key: 'nowplaying',                    selectors: ['#textR1',  '#lineR1_Group', '#CommandGoNowPlaying' ] },
    {keyCode:   0, key: 'changeaudiotrack',              selectors: ['#textL7',  '#lineL7',   '#CommandAudioTrack' ] },
    {keyCode:   0, key: 'changesubtitletrack',           selectors: ['#textR6',  '#lineR6',   '#CommandSubtitles' ] },
    {keyCode:  48, key: 'Digit0',                        selectors: ['#textR11', '#lineR11', '#CommandKey0' ] },
    {keyCode:  49, key: 'Digit1',                        selectors: ['#textR11', '#lineR11', '#CommandKey1' ] },
    {keyCode:  50, key: 'Digit2',                        selectors: ['#textR11', '#lineR11', '#CommandKey2' ] },
    {keyCode:  51, key: 'Digit3',                        selectors: ['#textR11', '#lineR11', '#CommandKey3' ] },
    {keyCode:  52, key: 'Digit4',                        selectors: ['#textR11', '#lineR11', '#CommandKey4' ] },
    {keyCode:  53, key: 'Digit5',                        selectors: ['#textR11', '#lineR11', '#CommandKey5' ] },
    {keyCode:  54, key: 'Digit6',                        selectors: ['#textR11', '#lineR11', '#CommandKey6' ] },
    {keyCode:  55, key: 'Digit7',                        selectors: ['#textR11', '#lineR11', '#CommandKey7' ] },
    {keyCode:  56, key: 'Digit8',                        selectors: ['#textR11', '#lineR11', '#CommandKey8' ] },
    {keyCode:  57, key: 'Digit9',                        selectors: ['#textR11', '#lineR11', '#CommandKey9' ] },
    {keyCode:   0, key: 'DigitStar',                     selectors: ['#textL12', '#lineL12', '#CommandKeyStar' ] },
    {keyCode:   0, key: 'DigitHash',                     selectors: ['#textR12', '#lineR12', '#CommandKeyHash' ] },
    {keyCode: 175, key: 'volumeup',                      selectors: ['#textL5',  '#lineL5',  '#CommandVolumeUp', '#CommandVolume' ] },
    {keyCode: 174, key: 'volumedown',                    selectors: ['#textL5',  '#lineL5',  '#CommandVolumeDown', '#CommandVolume' ] },
    {keyCode: 173, key: 'togglemute',                    selectors: ['#textL6',  '#lineL6',  '#CommandMute' ] },
    {keyCode:  38, key: 'up',                            selectors: ['#textL3',  '#lineL3',  '#CommandDpadUp', '#CommandDpad' ] },
    {keyCode:  40, key: 'down',                          selectors: ['#textL3',  '#lineL3',  '#CommandDpadDown', '#CommandDpad' ] },
    {keyCode:  37, key: 'left',                          selectors: ['#textL3',  '#lineL3',  '#CommandDpadLeft', '#CommandDpad' ] },
    {keyCode:  39, key: 'right',                         selectors: ['#textL3',  '#lineL3',  '#CommandDpadRight', '#CommandDpad' ] },
    {keyCode: 176, key: 'next',                          selectors: ['#textR8',  '#lineR8',  '#CommandNextTrack' ] },
    {keyCode: 177, key: 'previous',                      selectors: ['#textL9',  '#lineL9',  '#CommandPreviousTrack' ] },
    {keyCode:   0, key: 'fastforward',                   selectors: ['#textR7',  '#lineR7',  '#CommandFastForward' ] },
    {keyCode:   0, key: 'rewind',                        selectors: ['#textL8',  '#lineL8',  '#CommandRewind' ] },

    {keyCode:  13, key: 'select',                        selectors: ['#textL4',  '#lineL4',  '#CommandOk' ] },
    {keyCode: 196, key: 'back',                          selectors: ['#textR5',  '#lineR5',  '#CommandBack' ] },
    {keyCode:   0, key: 'info',                          selectors: ['#textL2',  '#lineL2',  '#CommandKeyMenu' ] },
    {keyCode:   0, key: 'guide',                         selectors: ['#textR3',  '#lineR3',  '#CommandGoGuide' ] },
    {keyCode:   0, key: 'channelup',                     selectors: ['#textR4',  '#lineR4',  '#CommandChannelUp', '#CommandChannels' ] },
    {keyCode:   0, key: 'channeldown',                   selectors: ['#textR4',  '#lineR4',  '#CommandChannelDown', '#CommandChannels' ] },
    {keyCode:   0, key: 'settings',                      selectors: ['#CommandKeysettings' ] },
    {keyCode:   0, key: 'teletext',                      selectors: ['#textR2',  '#lineR2',  '#CommandKeyTeletext' ] },
                                                    
    {keyCode:   0, key: 'play',                          selectors: ['#textR10', '#lineR10', '#CommandPlay' ] },
    {keyCode:   0, key: 'stop',                          selectors: ['#textR9',  '#lineR9',  '#CommandStop' ] },
    {keyCode:   0, key: 'pause',                         selectors: ['#textL11', '#lineL11', '#CommandPause' ] },
    {keyCode:   0, key: 'record',                        selectors: ['#textL10', '#lineL10', '#CommandRecord' ] },

    {keyCode:   0, key: 'home',                          selectors: ['#textL1',  '#lineL1',  '#ButtonLogo' ] }
];

let elementMap = null;
let elementMapByCommand = null;
let svgElem = null;
let exitMessage = null;
let timeOutToken = null;
let exitMessageShown = false;

function displayError(error) {

    if (!error) {
        return;
    }

    showAlert(error.message || error);
}

function showAlert(options) {
    return Emby.importModule('./modules/common/dialogs/alert.js').then(function (alert) {
        return alert(options);
    });
}

function endTestMode() {
    timeOutToken = null;
    if (svgElem) {
        svgElem.classList.remove('testmode');
    }
    showHideExitMessage(false);
}

function startTestMode() {

    if (timeOutToken) {
        clearTimeout(timeOutToken);
    }

    if (svgElem) {
        svgElem.classList.add('testmode' , 'testmode-base');
        timeOutToken = setTimeout(endTestMode, 4000);
    }
}

function showHideExitMessage(show) {

    exitMessageShown = show;

    if (exitMessage) {
        if (show) {
            exitMessage.classList.add('exit-visible');
        } else {
            exitMessage.classList.remove('exit-visible');
        }
    }
}

function onInput(evt) {

    console.debug('>>> onInput', evt.detail);
    const keyCode = evt.detail?.originalEvent?.keyCode;
    if (keyCode && elementMap && elementMap.has(keyCode)) {
        evt.preventDefault();
        return;
    }

    const command = evt.detail?.command;
    if (command && elementMapByCommand && elementMapByCommand.has(command)) {

        evt.preventDefault();

        if (exitMessageShown && command === 'back') {
            exitMessageShown = false;
            setTimeout(() => appRouter.back(), 100);
            return;
        }

        if (command === 'back') {
            showHideExitMessage(true);
        } else {
            showHideExitMessage(false);
        }

        startTestMode();

        let elements = elementMapByCommand.get(command);

        elements.forEach(e => e.classList.add('pressed'));

        setTimeout(() => elements.forEach(e => e.classList.remove('pressed')), 2000);
    }
}


function onKeyDown(evt) {
    console.debug('>>> onKeyDown', evt.code, evt.keyCode);
    onKey(evt, true);
}

function onKeyUp(evt) {
    console.debug('>>> onKeyUp', evt.code, evt.keyCode);
    onKey(evt, false);
}

function onKey(evt, isDown) {

    if (!evt.keyCode || evt.repeat || !elementMap || !elementMap.has(evt.keyCode) || evt.altKey || evt.shiftKey || evt.ctrlKey ) {
        return;
    }

    if (exitMessageShown && isDown && evt.keyCode === 196) {
        // allow the button to navigate back
        exitMessageShown = false;
        setTimeout(() => appRouter.back(), 100);
        return;
    }

    startTestMode();

    let elements = elementMap.get(evt.keyCode);

    if (isDown) {
        elements.forEach(e => e.classList.add('pressed'));
    } else {
        elements.forEach(e => e.classList.remove('pressed'));
    }

    if (!isDown && evt.keyCode === 196) {
        showHideExitMessage(true);
    } else if (evt.keyCode !== 196) {
        showHideExitMessage(false);
    }

    evt.preventDefault();
    evt.stopImmediatePropagation();
    evt.stopPropagation();

    //console.log('key: ' + evt.key + ' - ' + evt.keyCode + ', repeat: ' + evt.repeat + ', timestamp: ' + evt.timeStamp);
}

function createMap(view) {

    svgElem = view.querySelector('.svgContainer');
    exitMessage = svgElem.querySelector('.textlabel-exitmessage');

    elementMap = new Map();
    elementMapByCommand = new Map();

    for (let i = 0; i < buttonSelectors.length; i++) {

        var selectors = buttonSelectors[i].selectors;
        var elements = [];

        for (let n = 0; n < selectors.length; n++) {

            var selector = selectors[n];
            var elem = svgElem.querySelector(selector);
            if (elem) {
                elements.push(elem);
            }
        }

        if (elements.length > 0) {
            if (buttonSelectors[i].keyCode > 0) {
                elementMap.set(buttonSelectors[i].keyCode, elements);
            }
            elementMapByCommand.set(buttonSelectors[i].key, elements);
        }
    }
}

function translateTexts(container) {

    container.querySelectorAll('tspan[resourcekey]').forEach(function (tspan) {

        var key = tspan.getAttribute('resourcekey');

        var translatedText = globalize.translate(key);
        tspan.textContent = translatedText;
    });
}

function renderSettings(view) {

    try {

        elementMap = null;
        elementMapByCommand = null;
        svgElem = null;
        exitMessage = null;
        exitMessageShown = false;

        let promise = require(['text!inputdevicesui/RemoteControlGraphic.svg']);

        return promise.then(function(responses) {

            let svg = responses[0];

            let svgContainer = view.querySelector('.svgContainer');

            svgContainer.outerHTML = svg;

            svgContainer = view.querySelector('svg');

            svgContainer.style = 'width: auto; height: auto; flex-grow: 1000';
            svgContainer.classList.add('svgContainer', 'base-state');

            translateTexts(svgContainer);
            
            // Wait until completion of the transition
            setTimeout(() => createMap(view), 4000);

            setTimeout(() => svgContainer.classList.add('reveal'), 50);
        }).catch(function(err) { displayError(err)});
    } catch (error) {
        displayError(error);
        return Promise.resolve();
    }
}

function RemoteControlSettingsView(view, params) {

    BaseView.apply(this, arguments);
}

Object.assign(RemoteControlSettingsView.prototype, BaseView.prototype);

RemoteControlSettingsView.prototype.onResume = function (options) {

    BaseView.prototype.onResume.apply(this, arguments);

    renderSettings(this.view);

    dom.addEventListener(window, 'keydown', onKeyDown, { passive: false, capture: true });
    dom.addEventListener(window, 'keyup', onKeyUp, { passive: false, capture: true });
    inputManager.on(window, onInput, { passive: false, capture: true });

    if (window.RemoteControlInput) {
        window.RemoteControlInput.enableMediaButtonTestMode();
    }
};

RemoteControlSettingsView.prototype.onPause = function () {

    if (window.RemoteControlInput) {
        window.RemoteControlInput.enableMediaButtonTestMode();
    }

    inputManager.off(window, onInput, { passive: false, capture: true });
    dom.removeEventListener(window, 'keydown', onKeyDown, { passive: false, capture: true });
    dom.removeEventListener(window, 'keyup', onKeyUp, { passive: false, capture: true });

    let svgContainer = this.view.querySelector('.svgContainer');

    // SVG sometimes loses references to defs, so better reset each time
    svgContainer.outerHTML = '<div class="svgContainer base-state" style="width: auto; height: auto; flex-grow: 1000"></div>';

    elementMap = null;
    elementMapByCommand = null;
    svgElem = null;
    exitMessage = null;
    exitMessageShown = false;

    BaseView.prototype.onPause.apply(this, arguments);
};

export default RemoteControlSettingsView;