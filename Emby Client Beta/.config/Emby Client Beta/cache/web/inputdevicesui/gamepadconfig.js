/* jshint module: true */

import BaseView from 'baseView'; //// './../modules/viewmanager/BaseView.js';
import dom from 'dom';
import globalize from 'globalize';
import appRouter from 'appRouter';
import inputManager from 'inputManager';

require(['css!inputdevicesui/gamepadconfig.css']);

const buttonSelectors = [
    {keyCode: 195, key: 'GamepadA',                      selectors: ['#textR6', '#lineR5', '.button-a' ] },
    {keyCode: 196, key: 'GamepadB',                      selectors: ['#textR4', '#lineR4', '.button-b' ] },
    {keyCode: 197, key: 'GamepadX',                      selectors: ['#textR5', '#lineR7', '.button-x' ] },
    {keyCode: 198, key: 'GamepadY',                      selectors: ['#textR3', '#lineR3', '.button-y' ] },
    {keyCode: 200, key: 'GamepadLeftShoulder',           selectors: ['#textL2', '#lineL2', '.shoulder-left' ] },
    {keyCode: 199, key: 'GamepadRightShoulder',          selectors: ['#textR2', '#lineR2', '.shoulder-right' ] },
    {keyCode: 201, key: 'GamepadLeftTrigger',            selectors: ['#textL1', '#lineL1', '.trigger-left' ] },
    {keyCode: 202, key: 'GamepadRightTrigger',           selectors: ['#textR1', '#lineR1', '.trigger-right' ] },
    {keyCode: 208, key: 'GamepadView',                   selectors: ['#textL4', '#lineL4', '.button-view' ] },
    {keyCode: 207, key: 'GamepadMenu',                   selectors: ['#textR7', '#lineR6', '.button-menu' ] },
    {keyCode: 209, key: 'GamepadLeftThumbstickButton',   selectors: ['#textL3', '#lineL3', '#path5086' ] },
    {keyCode: 210, key: 'GamepadRightThumbstickButton',  selectors: ['#textL6', '#lineL6', '#path5088' ] },
    {keyCode: 203, key: 'GamepadDPadUp',                 selectors: ['#textL5', '#lineL5', '.dpad-up' ] },
    {keyCode: 204, key: 'GamepadDPadDown',               selectors: ['#textL5', '#lineL5', '.dpad-down' ] },
    {keyCode: 205, key: 'GamepadDPadLeft',               selectors: ['#textL5', '#lineL5', '.dpad-left' ] },
    {keyCode: 206, key: 'GamepadDPadRight',              selectors: ['#textL5', '#lineL5', '.dpad-right' ] },
    {keyCode: 214, key: 'GamepadLeftThumbstickLeft',     selectors: ['#textL3', '#lineL3', '.thumbstick-left-left' ] },
    {keyCode: 213, key: 'GamepadLeftThumbstickRight',    selectors: ['#textL3', '#lineL3', '.thumbstick-left-right' ] },
    {keyCode: 211, key: 'GamepadLeftThumbstickUp',       selectors: ['#textL3', '#lineL3', '.thumbstick-left-up' ] },
    {keyCode: 212, key: 'GamepadLeftThumbstickDown',     selectors: ['#textL3', '#lineL3', '.thumbstick-left-down' ] },
    {keyCode: 218, key: 'GamepadRightThumbstickLeft',    selectors: ['#textL6', '#lineL6', '.thumbstick-right-left' ] },
    {keyCode: 217, key: 'GamepadRightThumbstickRight',   selectors: ['#textL6', '#lineL6', '.thumbstick-right-right' ] },
    {keyCode: 215, key: 'GamepadRightThumbstickUp',      selectors: ['#textL6', '#lineL6', '.thumbstick-right-up' ] },
    {keyCode: 216, key: 'GamepadRightThumbstickDown',    selectors: ['#textL6', '#lineL6', '.thumbstick-right-down' ] },

    // On xbox, the B button gets remapped to 27
    {keyCode:  27, key: 'GamepadB',                      selectors: ['#textR4', '#lineR4', '.button-b' ] },
];

let elementMap = null;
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

    const keyCode = evt.detail?.originalEvent?.keyCode;
    if (keyCode && elementMap && elementMap.has(keyCode)) {
        evt.preventDefault();
    }
}

function onKeyDown(evt) {
    onKey(evt, true);
}

function onKeyUp(evt) {
    onKey(evt, false);
}

function onKey(evt, isDown) {

    if (!evt.keyCode || evt.repeat || !elementMap || !elementMap.has(evt.keyCode)) {
        return;
    }

    if (exitMessageShown && isDown && (evt.keyCode === 196 || evt.keyCode === 27)) {
        // allow the button to navigate back
        exitMessageShown = false;
        setTimeout(() => appRouter.back(), 100);
        evt.preventDefault();
        evt.stopImmediatePropagation();
        evt.stopPropagation();
        return;
    }

    startTestMode();

    let elements = elementMap.get(evt.keyCode);

    if (isDown) {
        elements.forEach(e => e.classList.add('pressed'));
    } else {
        elements.forEach(e => e.classList.remove('pressed'));
    }

    if (!isDown && (evt.keyCode === 196 || evt.keyCode === 27)) {
        showHideExitMessage(true);
    } else if (evt.keyCode !== 196 && evt.keyCode !== 27) {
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
            elementMap.set(buttonSelectors[i].keyCode, elements);
        }
    }
}

function translateTexts(container) {

    container.querySelectorAll('tspan[resourcekey]').forEach(function(tspan) {

        var key = tspan.getAttribute('resourcekey');

        var translatedText = globalize.translate(key);
        tspan.textContent = translatedText;
    });
}

function renderSettings(view) {

    try {

        elementMap = null;
        svgElem = null;
        exitMessage = null;
        exitMessageShown = false;

        let promise = require(['text!inputdevicesui/GamePadGraphic.svg']);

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

function GamepadSettingsView(view, params) {

    BaseView.apply(this, arguments);
}

Object.assign(GamepadSettingsView.prototype, BaseView.prototype);

GamepadSettingsView.prototype.onResume = function (options) {

    BaseView.prototype.onResume.apply(this, arguments);

    renderSettings(this.view);

    dom.addEventListener(window, 'keydown', onKeyDown, { passive: false, capture: true });
    dom.addEventListener(window, 'keyup', onKeyUp, { passive: false, capture: true });
    inputManager.on(window, onInput);
};

GamepadSettingsView.prototype.onPause = function () {

    inputManager.off(window, onInput);
    dom.removeEventListener(window, 'keydown', onKeyDown, { passive: false, capture: true });
    dom.removeEventListener(window, 'keyup', onKeyUp, { passive: false, capture: true });

    let svgContainer = this.view.querySelector('.svgContainer');

    // SVG sometimes loses references to defs, so better reset each time
    svgContainer.outerHTML = '<div class="svgContainer base-state" style="width: auto; height: auto; flex-grow: 1000"></div>';

    elementMap = null;
    svgElem = null;
    exitMessage = null;
    exitMessageShown = false;

    BaseView.prototype.onPause.apply(this, arguments);
};

export default GamepadSettingsView;