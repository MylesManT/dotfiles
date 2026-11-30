/* jshint module: true */
import globalize from 'globalize';
import TabbedSettingsView from 'tabbedSettingsView';

function getTabs() {

    return [
        {
            name: globalize.translate('QualityAndPerformance'),
            id: 'quality'
        },
        {
            name: globalize.translate('VideoOptions'),
            id: 'video'
        },
        {
            name: globalize.translate('AudioOptions'),
            id: 'videoaudio'
        }];
}

function MpvVideoSettingsView(view, params) {

    TabbedSettingsView.apply(this, arguments);
}

Object.assign(MpvVideoSettingsView.prototype, TabbedSettingsView.prototype);

MpvVideoSettingsView.prototype.getTabs = getTabs;

MpvVideoSettingsView.prototype.loadTabController = function (id) {

    return Emby.importModule('./mpvplayer/mpvoptionstab.js');
};

MpvVideoSettingsView.prototype.getTabControllerOptions = function (id) {

    const options = TabbedSettingsView.prototype.getTabControllerOptions.apply(this, arguments);
    options.id = id;
    return options;
};

MpvVideoSettingsView.prototype.destroy = function () {

    TabbedSettingsView.prototype.destroy.apply(this, arguments);

    this.apiClient = null;
};

export default MpvVideoSettingsView;