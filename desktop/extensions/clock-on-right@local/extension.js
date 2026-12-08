import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

export default class ClockOnRight extends Extension {
    enable() {
        const panel = Main.panel;
        this._clock = panel.statusArea.dateMenu.container;
        this._originalParent = this._clock.get_parent();
        this._originalIndex = this._originalParent.get_children().indexOf(this._clock);
        this._rightBox = panel._rightBox;

        this._originalParent.remove_child(this._clock);
        this._rightBox.add_child(this._clock);
        this._childAddedId = this._rightBox.connect('child-added', () => {
            if (this._rightBox.get_last_child() !== this._clock)
                this._rightBox.set_child_above_sibling(this._clock, null);
        });
    }

    disable() {
        this._rightBox.disconnect(this._childAddedId);
        this._rightBox.remove_child(this._clock);
        this._originalParent.insert_child_at_index(this._clock, this._originalIndex);
        this._clock = this._originalParent = this._rightBox = null;
    }
}
