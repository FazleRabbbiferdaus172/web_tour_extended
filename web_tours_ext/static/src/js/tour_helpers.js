import { TourHelpers } from "@web_tour/tour_service/tour_helpers";
import { patch } from "@web/core/utils/patch";

patch(TourHelpers.prototype, {
    async assertEqual(value) {
        const element = this._get_action_element();
        console.assert(element.textContent === value, `Fail assert Equal ${value}`)
    },

    async assertLike(value) {
        const element = this._get_action_element();
        console.assert(element.textContent.includes(value), `Fail assert Like ${value}`)
    },

    async assertGreater(value) {
        const element = this._get_action_element();
        console.assert(element.textContent > value, `Fail assert Greater ${value}`)
    },

    async assertLess(value) {
        const element = this._get_action_element();
        console.assert(element.textContent < value, `Fail assert Less ${value}`)
    }
});