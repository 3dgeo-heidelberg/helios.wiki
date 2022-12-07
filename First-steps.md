# First steps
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

## Learn by example

We have created a number of example jupyter notebooks that show you how to use HELIOS++ and especially its Python bindings:

[1 - Getting started with pyhelios](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/1-getting-started.ipynb)


[2 - Setting up the survey in pyhelios](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/2-the-survey.ipynb)

[3 - How to display the trajectory in pyhelios](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/trajectory_plot_demo.ipynb)


[A - Example survey "Arboretum"](https://nbviewer.org/github/3dgeo-heidelberg/helios/blob/dev/example_notebooks/arboretum_notebook.ipynb)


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

## Next steps

To become familiar with the inputs and outputs of `HELIOS++`, check out the variety of example surveys, execute them and have a look at the output. The following table provides an overview of the available demo surveys and scenes:

| survey.xml | Scene | Input Geometry | Platform | Scanner | Comments |
| ---------- | ----- | -------------- | -------- | ------- | -------- |
| demo/als_hd_demo_tiff.xml | Heidelberg area | GeoTIFF (25 m resolution) | SR-22 Airplane | *LEICA* ALS50-II | Just a terrain model, demonstration how to define and use default scanner settings|
| demo/als_interpolated_trajectory.xml | Simple ground plane | OBJ-model | SR-22 Airplane | *LEICA* ALS50-II | demonstration how to use the interpolated trajectory mode + shows how to override the scanner Mount in the survey |
| demo/light_als_toyblocks_multiscanner.xml | Toyblocks on terrain (plane) | OBJ-models of geometric primitives | SR-22 Airplane | Livox Mid-100 | Uses a multi-channel sensor model |
| demo/mls_wheat_demo.xml | Wheat models on terrain (plane) | OBJ-models of wheat plants | Tractor | *RIEGL* VZ-400 |  |
| demo/tls_arbaro_demo.xml | Tree models on terrain (plane) | OBJ-models of trees | Tripod | *RIEGL* VZ-400 | demonstration how to define and use default scanner settings, scene: demonstration of the `up` parameter of for the objloader |
| toyblocks/als_toyblocks.xml | Toyblocks on terrain (plane) | OBJ-models of geometric primitives | SR-22 Airplane | *RIEGL* VQ-880-G | |
| toyblocks/als_toyblocks_stripid.xml | Toyblocks on terrain (plane) | OBJ-models of geometric primitives | SR-22 Airplane | *RIEGL* VQ-880-G | demonstration how to use the strip-ID argument |
| toyblocks/livox_test.xml | Toyblocks on terrain (plane) | OBJ-models of geometric primitives | SR-22 Airplane | Livox Mid-70 | demonstration of a risley prism scanner |
| toyblocks/mls_toyblocks.xml | Toyblocks on terrain (plane) | Geometric primitives | Car | *RIEGL* VUX 1-UAV | |
| toyblocks/tls_toyblocks.xml | Toyblocks on terrain (plane) | Geometric primitives | Tripod | *RIEGL* VZ-400 | |
| toyblocks/uls_toyblocks_livox.xml | Toyblocks on terrain (plane) | OBJ-models of geometric primitives | Quadcopter | *RIEGL* VUX 1-UAV | demonstration of a risley prism scanner mounted on a UAV |
| toyblocks/uls_toyblocks_stop_and_turn.xml | Toyblocks on terrain (plane) | OBJ-models of geometric primitives | Quadcopter | *RIEGL* VUX 1-UAV | `stopAndTurn`-mode |
| toyblocks/uls_toyblocks_survey_scene_combo.xml | Toyblocks on terrain (plane) | OBJ-models of geometric primitives | Quadcopter | *RIEGL* VUX 1-UAV | Combined survey and scene, `efilepath` parameter |
| voxels/als_detailedVoxels_mode_comparison.xml | Tree models on terrain (plane) | detailedVoxels | SR-22 Airplane | *RIEGL* LMS-Q780 | FWFSettings demonstrated |
| voxels/tls_sphere_xyzloader.xml | Sphere and terrain (plane) | ASCII Point cloud (x y z) | Tripod | *RIEGL* VZ-400 | demonstration of point cloud loader which voxelizes the input point cloud before virtual scanning |
| voxels/tls_sphere_xyzloader_normals.xml | Sphere and terrain (plane) | ASCII Point cloud (x y z nx ny nz) | Tripod  |*RIEGL* VZ-400 | demonstration of point cloud loader which voxelizes the input point cloud before virtual scanning - case when the point cloud already has normals |
| voxels/uls_detailedVoxels_mode_comparison.xml | Tree models on terrain (plane) | detailedVoxels | Quadcopter | *RIEGL* VUX 1-UAV | comparison of detailed voxel modes for the same tree, FWFSettings demonstrated |