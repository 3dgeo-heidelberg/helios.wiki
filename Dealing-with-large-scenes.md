Many applications require airborne laser scanning simulations with large scenes. Without careful design of these scenes, we can quickly be limited by memory.

Memory requirements increase with the **number of primitives** in the scene. A primitive may be a triangle of an OBJ or a voxel. 
There are different ways to lower the number of primitives, depending on the scene and the applications, which can also be combined.

## Identify where high resolution is needed

How large your scene has to be and which parts of it require high resolution depends on your use case.

Limit the reconstructed scene to your area of interest (AOI). Your AOI may depend on your platform and its positions/trajectory and on your scanner and its range. A larger scene with objects of lower resolution may be required for an airborne laser scanning (ALS) simulation. For a terestrial laser scanning (TLS) simulations, higher resolution models may be needed but in a smaller overall area. 
You may also vary the level of detail as a function of the distance from the scanner. Use high-resolution objects near the scanner, but low-poly models or voxel models further away.

## Use more simple geometry types

Consider using more simple geometries, e.g.:
- Instead of a DTM/DEM in GeoTIFF format (regular grid cells), use adaptive TIN refinement (e.g. [Mandlburger et al. 2008](https://hess.copernicus.org/articles/13/1453/2009/))
- If the terrain is not relevant of the extent of the scene is small, you may even use a simple ground plane.
- Low-poly tree models instead of detailed tree mesh models with many complex leaves
- Voxelised trees instead of detailed tree mesh models
[add illustrations]

Hint: When retrieving geometries from online sources, search for "low poly".

## Simplify your geometries

Often, your OBJ object can be simplified, i.e., the amount of triangles can be reduced, without losing a lot of detail.
- In Blender, this can be done with the [decimate modifier](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html#:~:text=The%20Decimate%20modifier%20allows%20you,to%20correctly%20define%20the%20shape). A video guide can be found [here](https://www.youtube.com/watch?v=N4QY-1Vf6LM).
- Other possible tools include:
    - [Meshlab](https://www.meshlab.net/)- e.g. Simplification: Quadric Edge Collapse Decimation
    - [Simplygon](https://www.simplygon.com/)
    - [3d-geometry-simplify](https://libraries.io/npm/3d-geometry-simplify)
    - [Skimp](https://skimp4sketchup.com/) (not for free!)
    - and more
- [add illustrations]

## Lower the resolution, where possible

- DTM (GeoTIFF format) with larger grid size
- Voxel model with larger voxel size

[[https://user-images.githubusercontent.com/41050948/118051035-9e6c1000-b380-11eb-9a89-09152ef10846.png|height=400px]]
[[https://user-images.githubusercontent.com/41050948/108041952-8154c900-703f-11eb-8207-4a5f49a4a8a0.png|width=75px]] [[https://user-images.githubusercontent.com/41050948/118051059-a926a500-b380-11eb-835e-6590c5dab0c4.png|height=400px]]

a) res: 5 cm, 191,688 voxels          b) res: 25 cm, 6,385 voxels

## Workarounds

- Tile your scenes and run the simulation in (overlapping - to avoid edge effects) tiles.