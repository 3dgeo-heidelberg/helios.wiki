# HowTo 1: Export Blender scenes for HELIOS++ - Two ways

<center>

| ![Laquila_blender](https://user-images.githubusercontent.com/41050948/108045026-43f23a80-7043-11eb-80ce-f4bcaad9dbdd.png) | ![arrow](https://user-images.githubusercontent.com/41050948/108041952-8154c900-703f-11eb-8207-4a5f49a4a8a0.png) | ![Laquila_obj](https://user-images.githubusercontent.com/41050948/108041237-8cf3c000-703e-11eb-8b54-d0513554160e.png) | ![arrow](https://user-images.githubusercontent.com/41050948/108041952-8154c900-703f-11eb-8207-4a5f49a4a8a0.png) | ![Laquila_pointcloud](https://user-images.githubusercontent.com/41050948/108041245-8d8c5680-703e-11eb-89db-c1349f93d824.png)|
| ------ | ------ | ------ | ------ | ------ |
| **Blender Scene** |  | **HELIOS++ Scene** |  | **Simulated Point Cloud** |

</center>


## Option 1: Blender add-on [Blender2Helios](https://github.com/neumicha/Blender2Helios) by Michael Neumann

Blender2Helios was the first Blender add-on to export Blender scenes for HELIOS with the initial version developed in 2019, when the Java HELIOS version was still around. It allows exporting static scenes. The export settings are configured in the add-on preferences and optionally, a default survey can also be written.

## Option 2: Blender add-ons [dyn_b2h](https://github.com/3dgeo-heidelberg/dyn_b2h)

This repo contains two add-ons which are specifically for animated (i.e., dynamic) scenes but also work for static scenes.
- The **dyn_b2h** add-on allows exporting a Blender animation which was created using rigid motions and keyframes. This is done by converting the Blender transformations to sequences of rigid motions in HELIOS++, see [dynamic scenes](https://github.com/3dgeo-heidelberg/helios/wiki/Dynamic-scenes). 
- Some animations cannot be represented in HELIOS++ using rigid motions (e.g., deformations) or the scene is too big or too complex for efficient HELIOS++ simulations with animations. Or we do not need the scene to move during a simulation but rather want it to change between consecutive simulations. In these cases, the **multi_epoch_b2h** add-on can be used to export a time series of static scenes. Based on the user settings, a static scene is exported at certain frames of the animations and a separate scene is written for each time step (i.e., frame).

# HowTo 2: Obtain computer-generated tree models

## Based on the parametric model by Weber & Penn 1995

Reference:
> Weber, J. & Penn, J. (1995): **Creation and rendering of realistic trees.** *In Proceedings of the 22nd annual conference on Computer graphics and interactive techniques (SIGGRAPH95)*, pp. 119-128. 

### 1) [Arbaro (standalone software)](https://sourceforge.net/projects/arbaro)

### 2) [Sapling Tree Gen (Blender add-on)](https://docs.blender.org/manual/en/latest/addons/add_curve/sapling.html)

Built-in Blender add-on. No need to install, just enable under *Edit -> Preferences... -> Add-ons*. 

### 3) [tree gen (Blender add-on)](https://github.com/friggog/tree-gen)

## Further tools

### 4) [AMAPStudio (standalone software)](http://amapstudio.cirad.fr/)

### 5) [OnyxTree (standalone software)](http://onyxtree.com/)

### 6) [The Grove (Blender add-on, $)](https://www.thegrove3d.com/)

### 7) [Xfrog (standalone software, $)](http://xfrog.com/)


# HowTo 3: Create tree models from laser scanning point clouds

## Option 1: [AdTree](https://github.com/tudelft3d/adtree) (TU Delft)
Examples:

<img src="https://user-images.githubusercontent.com/41050948/107561710-29e9cf80-6bdf-11eb-9b70-fa801f741653.png" 
     width="400" />
<img src="https://user-images.githubusercontent.com/41050948/107561708-29513900-6bdf-11eb-92b5-f8b1aeb49085.png" 
     width="400" />

<img src="https://user-images.githubusercontent.com/41050948/107561808-48e86180-6bdf-11eb-9d1d-92b3392b7ad4.png" 
     width="400" />
<img src="https://user-images.githubusercontent.com/41050948/107561806-484fcb00-6bdf-11eb-9cad-0f7413b79f75.png" 
     width="400" />

<img src="https://user-images.githubusercontent.com/41050948/107561810-4980f800-6bdf-11eb-958b-3d532e02930b.png" 
     width="400" />
<img src="https://user-images.githubusercontent.com/41050948/107561809-48e86180-6bdf-11eb-9150-5860855ff481.png" 
     width="400" />

## Option 2: [TreeQSM](https://github.com/InverseTampere/TreeQSM)

## Option 3: [SimpleForest](https://simpleforest.org/)

# HowTo 4: Create scenes from OpenStreetMap

## Option 1: Blender add-on [Blosm](https://github.com/vvoovv/blender-osm)

An extensive documentation of the add-on, available as a free base version or a premium version, can be found on the [GitHub repository](https://github.com/vvoovv/blosm/wiki/Documentation).

## Option 2: OSM2World

### 1 Getting OpenStreetMap (OSM) data

* Go to www.openstreetmap.org
* Search for the desired place (e.g. Heidelberg)
* Select *Export* (green top button)
* Select *Manually select a different area* and define the region of interest
* Select *Export* (blue button below the region's coordinates)
* A file named *map.osm* will be downloaded to your computer

![osm_export](uploads/d9edcbd125f65048929f8e3617c7c3db/osm_export.PNG)

### 2 Converting OSM data into a 3D model

* Go to osm2world.org and download the latest build    
Alternatively, get the last version from the [github repository](https://github.com/tordanik/OSM2World)
* Run the executable (`java -jar OSM2World.jar`)
* Then select *File > Open OSM file* and once loaded *File > Export OBJ File*
* Alternatively, use the following command:
    `java -jar OSM2World.jar -i map.osm -o map.obj`    
    This will generate the 3D model files *map.obj* and *map.obj.mtl*
* For more instructions on how to use OSM2World, check the [wiki page](https://wiki.openstreetmap.org/wiki/OSM2World) 

#### 2.1 (Optional) Adding terrain elevation

Note that OSM data lacks elevation data, so that the generated terrain will be flat. However, it is possible to use elevation data from the Shuttle Radar Topography Mission (SRTM) (see wiki.openstreetmap.org/wiki/SRTM). The process is as follows:

* Create a OSM2World configuration file name *config.properties* with the following content:    
    `srtmDir = SRTM`
* Create a folder named *SRTM* in the OSM2World root folder
* Run OSM2World using the configuration:    
    `java -jar OSM2World.jar -i map.osm -o map.obj --config config.properties`    
    This will display a message indicating what STRM files are needed:   
    `warning: missing SRTM tile N49E008.hgt`
* Download the missing SRTM files into the *SRTM* folder.    
    Recommended source: [SRTMGL1 from USGS EROS Center](https://e4ftl01.cr.usgs.gov/MEASURES/SRTMGL1.003/) (requires account)
* Rerun OSM2World:    
    `java -jar OSM2World.jar -i map.osm -o map.obj --config config.properties`
