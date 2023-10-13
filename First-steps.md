# First steps and examples
## Installation
### Pre-built binaries (Windows)
`HELIOS++` is delivered to you as a zipped folder, including all the required libraries. Unzip the folder to a path where you have write permission. In the `run` subfolder, you will find `helios.exe`, which is the main executable.

You will also find a `data` subfolder with a number of example surveys, scanners, platforms and scenes. They provide a good starting point for experimentation and are required to pass some of the [test cases](#running-test-cases).


### Pre-built binaries (Linux)
The binaries have been built for Ubuntu 20.04, but may work on other/similar _debian_ systems. Some (less common) libraries are bundled and provided in the .tar.gz file.

To extract the files, run
```tar -xzvf helios_plusplus_lin.tar.gz```

Then, add the `run` folder to the `LD_LIBRARY_PATH` environment variable. *You need to do this every time you open a new shell or restart your computer!*

```
cd helios_plusplus_lin/run
export LD_LIBRARY_PATH=$(pwd):$LD_LIBRARY_PATH
cd ..
```

You should then be able to run `helios++`:

```
run/helios <path to survey file>
```

### Compile from source (Windows, Linux)
To compile `HELIOS++` from source, please follow the instructions given in the `BUILDME` file of the repository. Setting up the complete build chain from scratch should be possible in a few hours (including download times).

## Running test cases
To avoid unexpected behavior, we suggest to run the test cases after installation. To do this, open a Command Prompt or PowerShell Window (or another terminal application), navigate to the path where you have extracted `HELIOS++`, and run

    run\helios --test

The output should show that all tests are [PASSED]:

```
> run\helios.exe --test
TEST Randomness generation test                           [PASSED]
TEST Noise sources test                                   [PASSED]
TEST Discrete time test                                   [PASSED]
TEST Voxel parsing test                                   [PASSED]
TEST Ray intersection test                                [PASSED]
TEST Grove test                                           [PASSED]
TEST Serialization test                                   [PASSED]
TEST Asset loading test                                   [PASSED]
TEST Survey copy test                                     [PASSED]
TEST Plane fitter test                                    [PASSED]
TEST LadLut test                                          [PASSED]
TEST Platform physics test                                [PASSED]
TEST Functional platform test                             [PASSED]
TEST Scene part split test                                [PASSED]
TEST Rigid motion test                                    [PASSED]
TEST Fluxionum test                                       [PASSED]
TEST Energy models test                                   [PASSED]
TEST HPC test                                             [PASSED]
```

Be sure to also check if the return code is zero (environment variable ERRORLEVEL), e.g. on Windows:

```
> echo %ERRORLEVEL%
0
```
If you have extracted the data folder to a different path, make sure that `HELIOS++` can find the folder, e.g. by running it from the parent directory of the `data` folder (and running `helios` with an absolute path).

## Start your first simulation

Starting `HELIOS++` is done in a command line by telling it where to find the survey file.

Open a command prompt and navigate to the folder where you extracted `helios` to.

Type

    run\helios [survey-file]

and hit the Enter button to start the simulation.

The software has a modular architecture, where the simulation assets (i.e. platform, scene and scanner) are read from [XML files](#xml-file-structure) and linked scenepart files. `[survey-file]` is the absolute or relative path to a survey XML file. In this XML file, paths pointing to the scene XML, the platform XML and the scanner XML are provided. Sample scenes, platforms and scanners are provided in the `data` directory. For example, run

```
run\helios data\surveys\demo\tls_arbaro_demo.xml
```

which will run a simulation of a TLS scan of two trees from two scan positions. The output will be created in the `output/Survey Playback/Arbaro Demo` - folder under the timestamp of the simulation start. This point cloud can be visualized e.g. using [Cloud Compare](https://www.cloudcompare.org), and may look like this:

![arbaro_demo_hitObjectId](uploads/cd009fe0918a89677887799757582706/arbaro_demo_hitObjectId.png)   

## Optional arguments

To print the `HELIOS++` help message, type:

    run\helios -h

This gives you an overview of additional, optional arguments.


## XML file structure

The following figure provides a general overview of the main `HELIOS++` XML files, their content, and their connection:

<img src="https://user-images.githubusercontent.com/41050948/105335948-f4058c80-5bd8-11eb-8dd7-499653fae953.png" width="800">  

In the **survey XML**, scan positions or way points are configured and full waveform settings, platform settings, and scanner settings can be controlled.

The **scene XML** links to the different geometry parts, which can be of different types such as polygon meshes, georeferenced rasters (GeoTiff), point clouds or voxels. Different parameters and filters can be passed to define how to load and pre-process the linked files, including **transformations** such as translation, rotation and scaling of individual scene parts. More details are listed in on the [Scene subpage](Scene).

The **platform XML** contains the definition of different platforms, such as a stationary tripod for terrestrial laser scanning simulations, vehicles for mobile laser scanning simulations and aircrafts for airborne laser scanning simulations. A number of platforms are predefined (tripod, quadcopter, Cirrus SR-22, ...) and can be extended. See the `platforms.xml` file in the `data` folder.

The **scanner XML** contains scanner specifications like beam divergence, accuracy, deflector type, pulse frequency or pulse length. Similar to the platforms, a number of scanners are predefined in `scanners_als.xml` and `scanners_tls.xml` in the `data`-folder.

`HELIOS++` comes with a folder structure which helps in storing and finding these compartments. It is therefore recommended to work in the provided folder structure:

![Screenshot 2021-12-29 222858](https://user-images.githubusercontent.com/41050948/147704795-86fb085d-3148-464d-aa38-6092777be81f.png)

The paths pointing from the **survey XML** file to the other XML files can be set *relative* or *absolute*. Note that *relative* paths always **relate to the current working directory**, i.e. the directory where `helios` was called from. They hence usually start with `data/`, when following the suggested folder structure.

## Results/Output

The software loads the geometries and performs a simulation according to the specified input configurations. The [output](Output) is written to `output/Survey Playback`. Separate folders are created for each survey and for each time the survey is executed. Points are written to XYZ ASCII files (default) or LAS files (using the `--lasOutput` argument), with one file per leg (i.e. per scan position, flight line or path), respectively. Optionally, the full waveform can be exported, by adding `--writeWaveform` as command line argument.

Accordingly, a more elaborate example to start a simulation would be:

```
run\helios data\surveys\demo\tls_arbaro_demo.xml --lasOutput --writeWaveform --seed 42 -j 1
```

which creates a reproducible simulation (because of fixed `seed`, cf. [Controlling Randomness](Error-sources-and-randomness-control)) , writes LAS output files and additionally writes the fullwave signal into ASCII files. The result folder will look like this:

![image](uploads/79e6d88aa9415b6f744c00e04eb7027e/image.png)   

If you want to export the trajectory, you can provide the `trajectoryTimeInterval_s="0.01"` attribute in the `<scannerSettings [...]>` tag in the **survey XML**. The position and attitude of the platform will then be written to an ASCII output file for each leg every `0.01` seconds (depending on the value of the attribute). For static platforms (TLS), this attribute is ignored. See the separate page [Output](Output) for details on the file formats.

## Learn by example

We have created a number of example jupyter notebooks that show you how to use HELIOS++ and especially its XML syntax and Python bindings:

### XML demos
|                                                                                                                                                      |   |
|------------------------------------------------------------------------------------------------------------------------------------------------------|---|
| [![Example 1](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example1_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/1-tls_arbaro.ipynb)   | Two highly detailed tree models (loaded from .OBJ files) are scanned from two positions with a terrestrial laser scanner (TLS).  |
| [![Example 2](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example2_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/2-mls_wheat.ipynb)            | A wheat field (loaded from .OBJ files) is scanned from a tractor with mobile laser scanning (MLS). |
| [![Example 3](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example3_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/3-mls_toyblocks.ipynb)   |  A scene with different simple geometries (toyblocks, loaded from .OBJ files) is scanned by means of mobile laser scanning.  |
| [![Example 4](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example4_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/4-uls_toyblocks_surveyscene.ipynb)            | UAV-based laser scanning (ULS) is conducted over a toyblock scene. This example shows how to define the survey and the scene in a single XML file. |
| [![Example 5](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example5_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/5_als_hd_demo.ipynb)   | With airborne laser scanning (ALS), the terrain of Heidelberg (Germany) is scanned. For the virtual 3D scene, a digital terrain model (DTM) is loaded from a GeoTIFF. |
| [![Example 6](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example6_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/6-als_hd_height_above_ground.ipynb)            | Again, Heidelberg is scanned using a DTM of Heidelberg. This time, the airplaine holds a constant height above the ground by creating many support points with different heights. The many small segments are grouped to three strips using the `stripId` parameter. | 
| [![Example 7](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example7_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/7-tls_sphere_xyzloader.ipynb)   |  A point cloud (XYZ ASCII file) is loaded to a voxel model with HELIOS++ and then scanned by TLS. Voxel normals are computed from the point cloud, which affect the beam incidence angles and hence the computed intensities. |
| [![Example 8](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example8_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/8-als_uls_detailed_voxel.ipynb)      | Different modes for 3D (vegetation) modelling with `detailedVoxels` are demonstrated for a single tree. Both ULS and ALS simulations are conducted. |
| [![Example 9](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example9_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/9-tls_livox_demo.ipynb)   |  TLS is conducted using a Livox Mid-70 with a risley prism, resulting in a non-repeating, retina-like scanning pattern.  |
| [![Example 10](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example10_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/10-uls_toyblocks_livox.ipynb)            | A toyblocks scene is scanned by ULS scanning using a Livox Mid-70 sensor. |
| [![Example 11](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example11_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/11-als_toyblock_multi_scanner_livox.ipynb)   |   A toyblocks scene is scanned by ALS using the Livox Mid-100, a device composed of three Mid-40 units.  |
| [![Example 12](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example12_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/12-multi_scanner_puck.ipynb)            |  The configuration of multi-channel scanners is demonstrated with the Velodyne Puck, which has 16 channels. A "box scene" is used for visualisation and debugging purposes. |
| [![Example 13](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example13_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/13-interpolated_trajectory.ipynb)   |  ALS is simulated using a trajectory as input, from which platform position and platform attitude at a given time is read. HELIOS++ interpolated between the time values. The trajectory interpolation is demonstrated with simple examples using the box scene.  |
| [![Example 14](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example14_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/14-urban_mls_dynamic.ipynb)   | An urban scene with two moving vehicles is scanned using mobile laser scanning (MLS) from a car. The scene is [dynamic](https://github.com/3dgeo-heidelberg/helios/wiki/Dynamic-scenes), which means that the scene parts undergo rigid motion (translation, rotation) during the scan simulation. |
| [![Example 15](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/example15_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/15-tls_tree_dynamic.ipynb)   |  A tree with fluttering leaves is scanned using terrestrial laser scanning (TLS) from multiple scan positions. Leaf flutter is implemented by rotating the leaves during the virtual scans, see [Dynamic Scenes](https://github.com/3dgeo-heidelberg/helios/wiki/Dynamic-scenes).  |

### pyhelios
|                                                                                                                                                      |   |
|------------------------------------------------------------------------------------------------------------------------------------------------------|---|
| [![Tutorial I](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/tutorial_I_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/I-getting-started.ipynb)   |  A Tutorial to get started with pyhelios.  |
| [![Tutorial II](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/tutorial_II_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/II-the-survey.ipynb)            |   This tutorial demonstrated pyhelios functions for obtaining scanner device characteristics, accessing and modifying scanner and platform settings, adding legs to a survey, and more |
| [![Tutorial III](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/tutorial_III_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/III-pyhelios_sim_and_vis.ipynb)   |  This example shows how to load and run a simulation with pyhelios and displays the resulting output.   |
| [![Tutorial IV](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/tutorial_IV_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/IV-live_trajectory_plot.ipynb)            |  This tutorial shows how to use a callback function to create a live plot of the simulatied trajectory.   |

### Further examples

|                                                                                                                                                      |   |
|------------------------------------------------------------------------------------------------------------------------------------------------------|---|
| [![Example A](https://github.com/3dgeo-heidelberg/helios/blob/dev/img/exampleA_thumbnail.png?raw=true)](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/A-arboretum_notebook.ipynb)   |  An extensive example of using pyhelios to simulate ULS over a synthetic forest, which was modelled from TLS data. Includes various processing steps, like classification of TLS point cloud, creation of the 3D scene (DTM as GeoTIFF, voxelized forest as XYZ point cloud), configuration of the survey and comparison with a real ULS point cloud of the same scene. |

