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

// ReSharper disable UnusedParameter
function LogFilesTab(view, params) {

    BaseTab.apply(this, arguments);
}

Object.assign(LogFilesTab.prototype, BaseTab.prototype);

    let editObjectContainer;
    let editContainer;
    let isDataValid;

    function onInvalid(e) {

        if (e.target.offsetParent === null) {
            return;
        }

        isDataValid = false;
    }

    function displayError(error) {

        if (!error) {
            return;
        }

        loading.hide();

        showAlert(error.message || error);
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

    function onContentUpdate(arg1, arg2) {

        editObjectContainer = arg2;

        genericedit.setFormValues(editObjectContainer, editContainer);
    }

    function postCommand(commandId, data, itemId) {

        let postData = JSON.stringify({
            CommandId: commandId,
            Data: data,
            ItemId: itemId,
            ClientLocale: globalize.getCurrentLocale()
        });

        return window.LogFileInfoHost.postCommandAsync(postData);
    }

    function runUiCommand(commandId, data, itemId) {

        loading.show();

        return postCommand(commandId, data, itemId).then(function (response) {

            if (commandId === 'PageSave') {
                formHelper.handleConfigurationSavedResponse();
            }

            editObjectContainer = response;

            genericedit.setFormValues(response, editContainer);

            loading.hide();

            return Promise.resolve();
        });
    }

    function onButtonClick(e) {

        let button = e.target.closest('BUTTON');
        if (!button) {
            button = e.target.closest('INPUT');
            if (button) {
                let test = button.getAttribute('data-data1');
                if (!test) {
                    button = null;
                }
            }
        }

        if (!e.Data1 && (!button || button.hasAttribute('disabled'))) {
            return;
        }

        e.preventDefault();

        let commandId = e.Data1 || (button ? button.getAttribute('data-data1') : null);
        let itemId = e.Data2 || (button ? button.getAttribute('data-data2') : null);
        let confirmationPrompt = e.ConfirmationPrompt || (button ? button.getAttribute('data-prompt') : null);
        let caption = e.Caption || (button ? button.getAttribute('data-caption') : '');

        if (!commandId) {
            return;
        }

        e.stopPropagation();

        let data = null;

        if (genericedit.runCommand(commandId, editContainer, itemId)) {
            return;
        }

        if (editObjectContainer) {
            genericedit.getItemValues(editObjectContainer, editContainer);
            data = JSON.stringify(editObjectContainer.Object);

            if (commandId === 'WizardNext' || commandId === 'WizardFinish' || commandId === 'DialogOk' || commandId === 'PageSave') {
                let form = editContainer.closest('.optionsEditForm');
                if (form) {
                    isDataValid = true;
                    form.reportValidity();

                    if (!isDataValid || editObjectContainer.isDataValid === false) {
                        return;
                    }
                }
            }
        }

        function wrapRunCommand(run) {
            if (run) {
                runUiCommand(commandId, data, itemId)
                    .then(function () { }, displayError);
            }
        }

        if (confirmationPrompt) {
            dashboardConfirm(confirmationPrompt, caption, wrapRunCommand);
        } else {
            wrapRunCommand(true);
        }
    }

    function renderSettings(view) {

        try {
            window.LogFileInfoHost.getAppInfoAsync().then(function (container) {

                editObjectContainer = container;
                editContainer = view.querySelector('.editSection');
                editContainer.removeEventListener('click', onButtonClick);
                
                // ReSharper disable once Html.EventNotResolved
                editContainer.removeEventListener('invalid', onInvalid);

                genericedit.renderForm(editObjectContainer, editContainer).then(() => {
                    genericedit.setFormValues(editObjectContainer, editContainer);

                    editContainer.addEventListener('click', onButtonClick);
                    
                    // ReSharper disable once Html.EventNotResolved
                    editContainer.addEventListener('invalid', onInvalid, { capture: true });

                    loading.hide();
                });
            }).catch(function (err) { displayError(err); });;
        } catch (error) {
            displayError(error);
        }
    }

LogFilesTab.prototype.loadTemplate = function () {

// ReSharper disable once UseOfImplicitGlobalInFunctionScope
    return require(['text!about/logfiles.html']);
};

LogFilesTab.prototype.onResume = function (options) {

    BaseTab.prototype.onResume.apply(this, arguments);

    loading.hide();

    if (options.refresh) {
        renderSettings(this.view);
    }

    events.on(window.LogFileInfoHost, 'contentupdate', onContentUpdate);
};


LogFilesTab.prototype.onPause = function () {

    events.off(window.LogFileInfoHost, 'contentupdate', onContentUpdate);
    
    BaseTab.prototype.onPause.apply(this, arguments);
};

LogFilesTab.prototype.destroy = function () {

    BaseTab.prototype.destroy.apply(this, arguments);
};

export default LogFilesTab;
