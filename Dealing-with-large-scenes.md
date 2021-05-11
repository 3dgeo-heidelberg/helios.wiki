Many applications require airborne laser scanning simulations with large scenes. Without careful design of these scenes, we can quickly be limited by memory.

Memory requirements increase with the **number of primitives** in the scene. A primitive may be a triangle of an OBJ or a voxel. 
There are different ways to lower the number of primitives, depending on the scene and the applications, which can also be combined.

## Think about your use case

i.e. sichtbarkeitsanalyse vs. XXX

## Identify where high resolution is needed

How large your scene has to be and which parts of it require high resolution depends on the simulated platform and sensor and on your use case. Limit your reconstructed scene to your area of interest (AOI). Your AOI may depend on your platform and its positions/trajectory and on your scanner and its range. 
You may also var the level of detail as a function of the distance from the scanner. Model objects near the scanner in high resolution, but use low-poly models or voxel models further away.

## Use more simple geometry types

Consider using more simple geometries, e.g.:
- Instead of a DTM/DEM in GeoTIFF format (regular grid cells), use adaptive TIN refinement (e.g. [Mandlburger et al. 2008](https://hess.copernicus.org/articles/13/1453/2009/)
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
[add illustrations]

## Workarounds

- Tile your scenes and run the simulation in (overlapping - to avoid edge effects) tiles.