import joint from "../Resources/joint.png";
import propup from "../Resources/propup.png";
import mount from "../Resources/mount.jpg";
import polarix from "../Resources/polarix.jpeg";
import polarix1 from "../Resources/polarix1.jpeg";
import polarix2 from "../Resources/polarix2.jpeg";
import arkPlaceholder from "../Resources/ark0.jpg";
import ark1 from "../Resources/ark1.jpg";

/*
 * Images shown in each hardware project modal, in this order.
 * Keys must match the project `name` in ./projects.js exactly.
 *
 *   One image            -> shown on its own, with no arrows or thumbnails
 *   Two or more images   -> shown as a carousel
 *   No entry / empty []  -> the project's cover image is shown
 *
 * To use real photos: put the file in ../Resources, import it above, and
 * list it here (captions are optional):
 *   "Joint Detector": [{ src: joint }, { src: jointBench, caption: "Bench test" }],
 */

const gallery = {
    // Hardware
    "ARK0 & ARK1": [{ src: arkPlaceholder }, {src: ark1}],
    "Joint Detector": [{ src: joint }],
    "ProPup Feet Design": [{ src: propup }],
    "Differential Mount Design": [{ src: mount }],
    "Polarix": [{src: polarix}, {src: polarix1}, {src: polarix2}],
};

export default gallery;
