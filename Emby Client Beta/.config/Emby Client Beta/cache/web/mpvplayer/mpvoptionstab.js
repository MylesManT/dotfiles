/* jshint module: true */

import BaseTab from 'baseSettingsTab';
import globalize from 'globalize';
import loading from 'loading';
import genericedit from 'genericedit';
import formHelper from 'formHelper';
import 'emby-select';
import 'emby-button';
import 'paper-icon-button-light';
import 'emby-input';
import 'emby-checkbox';
import events from 'events';

function displayError(error) {

    if (error) {
        loading.hide();
        showAlert(error.message || error);
    }
}

function showConfirm(options) {
    return Emby.importModule('./modules/common/dialogs/confirm.js').then(function (confirm) {
        return confirm(options);
    });
}

function showAlert(options) {
    return Emby.importModule('./modules/common/dialogs/alert.js').then(function (alert) {
        return alert(options);
    });
}

function dashboardConfirm(message, title, callback) {

    showConfirm(message, title).then(function () {
        callback(true);
    }, function () {
        callback(false);
    });
}

function MpvOptionsTab(view, params, options) {

    BaseTab.apply(this, arguments);

    this.view = view;
    this.params = params;
    this.options = options;

    this.editObjectContainer = null;
    this.editContainer = null;
    this.isDataValid = true;

    this.boundOnButtonClick = this.onButtonClick.bind(this);
    this.boundOnContentUpdate = this.onContentUpdate.bind(this);
    this.boundOnInvalid = this.onInvalid.bind(this);
}

Object.assign(MpvOptionsTab.prototype, BaseTab.prototype);


MpvOptionsTab.prototype.onInvalid = function (e) {

    if (e.target.offsetParent === null) {
        return;
    }

    this.isDataValid = false;
}

MpvOptionsTab.prototype.onContentUpdate = function (arg1, arg2) {

    this.editObjectContainer = arg2;

    genericedit.setFormValues(this.editObjectContainer, this.editContainer);
}

MpvOptionsTab.prototype.postCommand = function (commandId, data, itemId) {

    const postData = JSON.stringify({
        CommandId: commandId,
        Data: data,
        ItemId: itemId,
        ClientLocale: globalize.getCurrentLocale()
    });

    switch (this.options.id) {
        case 'quality':
            return window.MpvOptionsHost.postCommandQualityAsync(postData);
        case 'video':
            return window.MpvOptionsHost.postCommandVideoAsync(postData);
        case 'videoaudio':
            return window.MpvOptionsHost.postCommandVideoAudioAsync(postData);
    }
    
    throw new Error('Unknown tab id: ' + this.id);
}

MpvOptionsTab.prototype.runUiCommand = function (commandId, data, itemId) {

    loading.show();

    return this.postCommand(commandId, data, itemId).then( (response) => {

        if (commandId === 'PageSave') {
            formHelper.handleConfigurationSavedResponse();
        }

        this.editObjectContainer = response;

        genericedit.setFormValues(response, this.editContainer);

        loading.hide();

        return Promise.resolve();
    });
}

MpvOptionsTab.prototype.onButtonClick = function (e) {

    let button = e.target.closest('BUTTON');
    if (!button) {
        button = e.target.closest('INPUT');
        if (button) {
            const test = button.getAttribute('data-data1');
            if (!test) {
                button = null;
            }
        }
    }

    if (!e.Data1 && (!button || button.hasAttribute('disabled'))) {
        return;
    }

    e.preventDefault();

    const commandId = e.Data1 || (button ? button.getAttribute('data-data1') : null);
    const itemId = e.Data2 || (button ? button.getAttribute('data-data2') : null);
    const confirmationPrompt = e.ConfirmationPrompt || (button ? button.getAttribute('data-prompt') : null);
    const caption = e.Caption || (button ? button.getAttribute('data-caption') : '');

    if (!commandId) {
        return;
    }

    e.stopPropagation();

    let data = null;

    if (genericedit.runCommand(commandId, this.editContainer, itemId)) {
        return;
    }

    if (this.editObjectContainer) {
        genericedit.getItemValues(this.editObjectContainer, this.editContainer);
        data = JSON.stringify(this.editObjectContainer.Object);

        if (commandId === 'WizardNext' || commandId === 'WizardFinish' || commandId === 'DialogOk' || commandId === 'PageSave') {
            const form = this.editContainer.closest('.optionsEditForm');
            if (form) {
                this.isDataValid = true;
                form.reportValidity();

                if (!this.isDataValid || this.editObjectContainer.isDataValid === false) {
                    return;
                }
            }
        }
    }

    const that = this;
    
    function wrapRunCommand(run) {
        if (run) {
            that.runUiCommand(commandId, data, itemId)
                .then(function () { }, displayError);
        }
    }

    if (confirmationPrompt) {
        dashboardConfirm(confirmationPrompt, caption, wrapRunCommand);
    } else {
        wrapRunCommand(true);
    }
}

MpvOptionsTab.prototype.getOptions = function () {
    
    switch (this.options.id) {
    case 'quality':
            return window.MpvOptionsHost.getQualityOptionsAsync();
    case 'video':
            return window.MpvOptionsHost.getVideoOptionsAsync();
    case 'videoaudio':
            return window.MpvOptionsHost.getVideoAudioOptionsAsync();
    }
    
    throw new Error('Unknown tab id: ' + this.id);
}

MpvOptionsTab.prototype.renderSettings = function () {

    try {
        this.getOptions().then(function (container) {

            this.editObjectContainer = container;
            this.editContainer = this.view.querySelector('.editSection');
            this.editContainer.removeEventListener('click', this.boundOnButtonClick);

            // ReSharper disable once Html.EventNotResolved
            this.editContainer.removeEventListener('invalid', this.boundOnInvalid);

            genericedit.renderForm(this.editObjectContainer, this.editContainer).then(() => {
                genericedit.setFormValues(this.editObjectContainer, this.editContainer);

                this.editContainer.addEventListener('click', this.boundOnButtonClick);

                // ReSharper disable once Html.EventNotResolved
                this.editContainer.addEventListener('invalid', this.boundOnInvalid, { capture: true });

                loading.hide();
            });
        }.bind(this)).catch(function (err) { displayError(err); });;
    } catch (error) {
        displayError(error);
    }
}

MpvOptionsTab.prototype.loadTemplate = function () {

    // ReSharper disable once UseOfImplicitGlobalInFunctionScope
    return require(['text!mpvplayer/mpvoptionstab.html']);
};

MpvOptionsTab.prototype.onResume = function (options) {

    BaseTab.prototype.onResume.apply(this, arguments);

    loading.hide();
    this.renderSettings(this.view);

    ////if (options.refresh) {
    ////    this.renderSettings(this.view);
    ////}

    events.on(window.MpvOptionsHost, 'contentupdate', this.boundOnContentUpdate);
};


MpvOptionsTab.prototype.onPause = function () {

    events.off(window.MpvOptionsHost, 'contentupdate', this.boundOnContentUpdate);

    BaseTab.prototype.onPause.apply(this, arguments);
};

MpvOptionsTab.prototype.destroy = function () {

    BaseTab.prototype.destroy.apply(this, arguments);
};

export default MpvOptionsTab;
