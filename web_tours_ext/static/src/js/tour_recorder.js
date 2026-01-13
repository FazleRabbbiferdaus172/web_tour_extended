import {TourRecorder} from "@web_tour/tour_service/tour_recorder/tour_recorder";
import {patch} from "@web/core/utils/patch";
import {useState} from "@odoo/owl";
import {tourRecorderState} from "@web_tour/tour_service/tour_recorder/tour_recorder_state";


patch(TourRecorder.prototype, {
    setup() {
        super.setup(...arguments);
        this.assertChoice = [{key: "Equal", action: "assertEqual"}, {
            key: "Like",
            action: "assertLike"
        }, {key: "Greater", action: "assertGreater"}, {key: "Less", action: "assertLess"}];
        debugger;
        let current_state = this.state;
        this.state.assertChoice = false;
        this.state.assertValue = false;
    },

    recordClickEvent(ev) {
        if (!this.state.recording || ev.target.closest(".o_tour_recorder")) {
            return;
        }
        const pathElements = ev.composedPath().filter((p) => p instanceof Element);
        this.addTourStep([...pathElements]);

        const lastStepInput = this.state.steps.at(-1);
        // Check that pointerdown and pointerup paths are different to know if it's a drag&drop or a click
        if (
            JSON.stringify(pathElements.map((e) => e.tagName)) !==
            JSON.stringify(this.originClickEvent.map((e) => e.tagName))
        ) {
            lastStepInput.run = `drag_and_drop ${lastStepInput.trigger}`;
            lastStepInput.trigger = getShortestSelector(this.originClickEvent);
        } else if (this.state.assertChoice !== false) {
            debugger
            const lasStepInput = this.state.steps.at(-1);
            lastStepInput.run = `${this.state.assertChoice} ${this.state.assertValue}`;
            this.state.assertChoice = false;
            this.state.assertValue = false;
        } else {
            const lastStepInput = this.state.steps.at(-1);
            lastStepInput.run = "click";
        }

        tourRecorderState.setCurrentTourRecorder(this.state.steps);
    },


    setAssertChoice(action) {
        debugger
        this.state.assertChoice = action;
    },

    removeAssertChoice() {
        debugger
        this.state.assertChoice = false;
    }
});

