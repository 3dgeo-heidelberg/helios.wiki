# HowTo 1: Create scenes from OpenStreetMap

## Option 1: OSM2World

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

## Option 2: Blender add-on [blender-osm](https://github.com/vvoovv/blender-osm)

An extensive documentation of the add-on, available as a free base version or a premium version, can be found on the [GitHub repository](https://github.com/vvoovv/blender-osm/wiki/Documentation).

# HowTo 2: Export Blender scenes for HELIOS++

<center>

| ![Laquila_blender](https://user-images.githubusercontent.com/41050948/108045026-43f23a80-7043-11eb-80ce-f4bcaad9dbdd.png) | ![arrow](https://user-images.githubusercontent.com/41050948/108041952-8154c900-703f-11eb-8207-4a5f49a4a8a0.png) | ![Laquila_obj](https://user-images.githubusercontent.com/41050948/108041237-8cf3c000-703e-11eb-8b54-d0513554160e.png) | ![arrow](https://user-images.githubusercontent.com/41050948/108041952-8154c900-703f-11eb-8207-4a5f49a4a8a0.png) | ![Laquila_pointcloud](https://user-images.githubusercontent.com/41050948/108041245-8d8c5680-703e-11eb-89db-c1349f93d824.png)|
| ------ | ------ | ------ | ------ | ------ |
| **Blender Scene** | ![arrow](https://user-images.githubusercontent.com/41050948/108041952-8154c900-703f-11eb-8207-4a5f49a4a8a0.png) | **HELIOS++ Scene** | ![arrow](https://user-images.githubusercontent.com/41050948/108041952-8154c900-703f-11eb-8207-4a5f49a4a8a0.png) | **Simulated Point Cloud** |

</center>


## 1 Install the Blender add-on [Blender2Helios](https://github.com/neumicha/Blender2Helios).

Download the GitHub repository and install the file Blender2Helios.py as add-on in Blender. In the add-on preferences, choose the correct path to your HELIOS++ root directory.

## 2 Model your scene

Model your scene in [Blender](https://www.blender.org/). Organize your objects in collections. Objects which shall be ignored can be placed in a collection called "Ignore".

## 3 Export your scene

Export your scene by selecting *Render -> Run Blender2Helios Export*. The objects will be written to separate folders in your HELIOS++ root directory for each collection and a corresponding scene-XML file will be written. 

## 4 Detailed description

For a detailed description of the add-on, check out the [Blender2Helios Wiki](https://github.com/neumicha/Blender2Helios/wiki).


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


# HowTo 4: Obtain computer-generated tree models

## Option 1: [Arbaro](https://sourceforge.net/projects/arbaro)

Reference:
> Weber, J. & Penn, J. (1995): **Creation and rendering of realistic trees.** *In Proceedings of the 22nd annual conference on Computer graphics and interactive techniques (SIGGRAPH95)*, pp. 119-128. 

## Option 2: [AMAPStudio](http://amapstudio.cirad.fr/)

## Option 3: [OnyxTree](http://onyxtree.com/)

## Option 4: [Xfrog](http://xfrog.com/)