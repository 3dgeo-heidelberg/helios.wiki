Many applications require airborne laser scanning simulations with large scenes. Without careful design of these scenes, we can quickly be limited by memory.

Memory requirements increase with the **number of primitives** in the scene. A primitive may be a triangle of an OBJ or a voxel. 
There are different ways to lower the number of primitives, depending on the scene and the applications, which can also be combined.

## Use more simple geometries

For parts of the scene, where no high detail is needed, consider using more simple geometries, e.g.:
- A simple ground plane instead of a DTM 
- Trees with simple crown geometries (spheres, hemi-ellipsoids, cones) instead of detailed tree mesh models with multiple triangles per leaf
- Voxelised trees instead of detailed tree mesh models
[add illustrations]

## Simplify your geometries

It might be, that your OBJ object can be simplified, i.e., the amount of triangles can be reduced.
[How to do this in blender]
[How to do this with external tools]
[add illustrations]

## Lower the resolution, where possible

- DTM with larger grid size
- Voxel model with larger voxel size
[add illustrations]

## Think about your use case
Reflect if highest resolution really needed, e.g. [...]
## Workarounds

- Simulate overlapping tiles? 