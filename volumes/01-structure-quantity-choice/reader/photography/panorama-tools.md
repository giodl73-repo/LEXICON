# Tools for stitching a panorama from multiple photos

For a mostly automatic stitch within Photoshop, try Photomerge with overlapping files and a suitable layout. Hugin is a useful choice when you want to examine and edit the control points that match features in neighboring photos. Those choices matter more when the first automatic panorama fails.

## Inspect one join

Start with frames that share several fixed features. Align the photos and inspect a roofline across the seam. In Hugin, check whether the paired points really identify the same corners. Repeated windows can fool a match. Correct the points and inspect a different feature that you did not use for alignment.

## Find a capture problem

If the distant roof lines up while a nearby railing doubles, the viewpoint may have shifted between frames. A single alignment can struggle to satisfy both depths. A new sequence rotating around the lens’s no-parallax point or a seam away from that railing may help.

## Change one thing

One pedestrian appears twice while the buildings align. Would adding more matches on the pedestrian help?

The pedestrian moved. Align on fixed features and choose which frame contributes the person at the seam.

## Follow the Tables

- [Visual composition and viewpoint](../../../../tables/entries/visual-viewpoint.md) · `viewing-station`
- [Georeferencing and the choice of control points](../../../../tables/entries/map-georeferencing.md) · `independent-checkpoint`
- [Photographic cropping and the source frame](../../../../tables/entries/photographic-crop.md) · `crop-edge`
- [Can the editor place the drummer outside the printed crop?](../../../../guides/atlas/account-for-the-frame.md#vanished-drummer)

## Sources

- [Hugin · Panorama editor and control points](https://hugin.sourceforge.io/docs/manual/Hugin_Panorama_Editor_window.html)
- [Adobe · Photomerge in Photoshop](https://helpx.adobe.com/photoshop/desktop/repair-retouch/clean-restore-images/create-panoramic-images-with-photomerge.html)
- [Hugin · Viewpoint and parallax](https://hugin.sourceforge.io/docs/manual/Image_positioning_model.html)
