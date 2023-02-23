Many applications require airborne laser scanning simulations with large scenes. Without careful design of these scenes, we can quickly be limited by memory.

Memory requirements increase with the **number of primitives** in the scene. A primitive may be a triangle of an OBJ or a voxel. 
There are different ways to lower the number of primitives, depending on the scene and the applications, which can also be combined.

## Identify where high resolution is needed

How large your scene has to be and which parts of it require high resolution depends on your use case.

Limit the reconstructed scene to your area of interest (AOI). Your AOI may depend on your platform and its positions/trajectory and on your scanner and its range. A larger scene with objects of lower resolution may be required for an airborne laser scanning (ALS) simulation. For a terrestrial laser scanning (TLS) simulations, higher resolution models may be needed but in a smaller overall area. 
You may also vary the level of detail as a function of the distance from the scanner. Use high-resolution objects near the scanner, but low-poly models or voxel models further away.

## Use more simple geometry types

Consider using more simple geometries, e.g.:
- Instead of a DTM/DEM in GeoTIFF format (regular grid cells), use adaptive TIN refinement (e.g. [Mandlburger et al. 2008](https://hess.copernicus.org/articles/13/1453/2009/))
- If the terrain is not relevant of the extent of the scene is small, you may even use a simple ground plane.
- Low-poly tree models instead of detailed tree mesh models with many complex leaves

Hint: When retrieving geometries from online sources, search for "low poly".

## Simplify your geometries

Often, your OBJ object can be simplified, i.e., the amount of triangles can be reduced, without losing a lot of detail.
- In Blender, this can be done with the [decimate modifier](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html#:~:text=The%20Decimate%20modifier%20allows%20you,to%20correctly%20define%20the%20shape). A video guide can be found [here](https://www.youtube.com/watch?v=N4QY-1Vf6LM). With [BlenderGIS](https://github.com/domlysz/BlenderGIS), also GeoTIFFs can be loaded into Blender, decimated and saved as OBJ meshes. 
- Other possible tools to simplify your geometry include:
    - [Meshlab](https://www.meshlab.net/) e.g. Simplification: Quadric Edge Collapse Decimation
    - [Simplygon](https://www.simplygon.com/)
    - [3d-geometry-simplify](https://libraries.io/npm/3d-geometry-simplify)
    - [Skimp](https://skimp4sketchup.com/) (not for free!)
    - and more

An investigation on a tree model showed that for certain use cases (here: flight plan validation), a reduction by a factor of 100 in the number of primitives and also in the file size has negligible impact on the resulting point distribution. A comparison of three tree models (6 Mio. triangles, 4 Mio. triangles, 50,000 triangles) is shown below. Read more here: [tree-model-study.pdf](uploads/tree-model-study.pdf)
![scion_trees](uploads/scion_trees.png)

## Lower the resolution, where possible

- Digital elevation models (DEMs; in GeoTIFF format) with larger grid size

DEMs are triangulated within HELIOS++ when building the scene. Thus, two triangles are built for each cell. A 10 times higher resolution (grid size) increases the number of triangles by a factor of 10<sup>2</sup>. 

| 0.5 m resolution | 5 m resolution | 10 m resolution | 25 m resolution | 
| ------ | ------ | ------ | ------ | 
| ![SwissTopo_DTM_0,5m_res](https://user-images.githubusercontent.com/41050948/118092486-75716c80-b3cc-11eb-9c3b-cae290471a8a.png) | ![SwissTopo_DTM_5m_res](https://user-images.githubusercontent.com/41050948/118092479-73a7a900-b3cc-11eb-8cbe-22ffc297210e.png) | ![SwissTopo_DTM_10m_res](https://user-images.githubusercontent.com/41050948/118092482-74d8d600-b3cc-11eb-86f4-0eef157b94a8.png) | ![SwissTopo_DTM_25m_res](https://user-images.githubusercontent.com/41050948/118092484-75716c80-b3cc-11eb-8385-9bb4df1e2ff8.png) | 
| ![SwissTopo_DTM_zoom_0,5m_res](https://user-images.githubusercontent.com/41050948/118093933-655a8c80-b3ce-11eb-9ea3-f9bacf2dff48.png) | ![SwissTopo_DTM_zoom_5m_res](https://user-images.githubusercontent.com/41050948/118093928-64295f80-b3ce-11eb-8633-5e15268b393f.png) | ![SwissTopo_DTM_zoom_10m_res](https://user-images.githubusercontent.com/41050948/118093929-64c1f600-b3ce-11eb-95e3-f875bdf0a58c.png) | ![SwissTopo_DTM_zoom_25m_res](https://user-images.githubusercontent.com/41050948/118093931-655a8c80-b3ce-11eb-847d-a72991585ed4.png) | 
| ~8,000,000 triangles | ~80,000 triangles  | ~19,600 triangles | ~3,000 triangles | 

DEM from: [swissALTI3D](https://www.swisstopo.admin.ch/en/geodata/height/alti3d.html), Open Government Data, [Federal Office of Topography swisstopo](https://www.swisstopo.admin.ch/en/home.html)


- Voxel model with larger voxel size

<img src="https://user-images.githubusercontent.com/41050948/118051035-9e6c1000-b380-11eb-9a89-09152ef10846.png" height="400"/>
<img src="https://user-images.githubusercontent.com/41050948/108041952-8154c900-703f-11eb-8207-4a5f49a4a8a0.png" width="75"/>
<img src="https://user-images.githubusercontent.com/41050948/118051059-a926a500-b380-11eb-835e-6590c5dab0c4.png" height="400"/>

a) res: 5 cm, 191,688 voxels          b) res: 25 cm, 6,385 voxels

## Workarounds

- Tile your scene and then build the tiles and run the simulations on them separately. However, use overlapping tiles to avoid edge effects.