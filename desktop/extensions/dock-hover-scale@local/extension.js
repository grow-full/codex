import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import {dockManager} from 'file:///usr/share/gnome-shell/extensions/ubuntu-dock@ubuntu.com/extension.js';

export default class DockHoverScale extends Extension {
    enable() {
        this._scales = new Map();
        this._timer = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 45, () => {
            this._update();
            return GLib.SOURCE_CONTINUE;
        });
    }

    _update() {
        const active = new Set();
        for (const dock of dockManager?.constructor.allDocks ?? []) {
            const buttons = dock.dash.getAppIcons();
            const hovered = buttons.findIndex(button => button.hover);
            for (const [index, button] of buttons.entries()) {
                const actor = button.icon._iconBin;
                if (!actor)
                    continue;
                active.add(actor);
                const distance = hovered < 0 ? Infinity : Math.abs(index - hovered);
                const scale = distance === 0 ? 1.25 : distance === 1 ? 1.10 : 1;
                if ((this._scales.get(actor) ?? 1) === scale)
                    continue;
                actor.set_pivot_point(0.5, 0.8);
                actor.ease({
                    scale_x: scale,
                    scale_y: scale,
                    duration: 130,
                    mode: Clutter.AnimationMode.EASE_OUT_QUAD,
                });
                if (scale === 1)
                    this._scales.delete(actor);
                else
                    this._scales.set(actor, scale);
            }
        }
        for (const actor of this._scales.keys()) {
            if (!active.has(actor))
                this._scales.delete(actor);
        }
    }

    disable() {
        GLib.Source.remove(this._timer);
        for (const actor of this._scales.keys()) {
            actor.remove_transition('scale-x');
            actor.remove_transition('scale-y');
            actor.set_scale(1, 1);
        }
        this._scales.clear();
    }
}
