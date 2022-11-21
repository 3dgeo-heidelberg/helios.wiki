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
Currently, the following arguments are supported:

```
-h or --help : Show this help

--version : Show the full version of HELIOS++

--test : Run tests to check helios++ behaves as expected

--unzip <input_path> <output_path>
        Decompress the file at input path and write it decompressed at output path.
        File at input path must be the compressed output of helios++

--assets <dir_path> : Specify the path to assets directory
        By default: ./assets/

--output <dir_path> : Specify the path to output directory
        By default: ./output/

--splitByChannel : Use this flag to enable the one-file-per-device
        writing mode when using a multi-channel scanner.
        By default one-file-for-all writing is enabled

--writeWaveform : Use this flag to enable full waveform writing
        By default waveform is NOT written to output file

--calcEchowidth : Use this flag to enable full waveform fitting
        By default the full waveform is NOT fitted

--fullwaveNoise : Use this flag to add noise when computing full waveform
        By default: full waveform noise is disabled

--fixedIncidenceAngle : Use this flag to use fixed incidence angle
        Fixed incidence angle of exactly 0.0 will be considered for all intersections

--seed <seed>: Specify the seed for randomness generation
        It can be an intenger, a decimal or a timestamp with format
        YYYY-mm-DD HH::MM::SS
                By default: a random seed is generated

--gpsStartTime <string>: Specify a fixed start time for GPS
        It can be either a posix timestamp or a"YYYY-MM-DD hh:mm:ss" date time string
                By default: An empty string "" is used, which leads to
                        using current system time

--lasOutput : Use this flag to generate the output point cloud in LAS format (v 1.4)

--las10: Use this flag to write in LAS format (v 1.0)

--zipOutput : Use this flag to generate compressed output

--lasScale : Specify the decimal scale factor for LAS output

--parallelization <integer> : Specify the parallelization strategy
        0 for a static/dynamic chunk based parallelization and 1 for a
        warehouse based one.
                By default: Static/dynamic chunk based strategy is used

-j or --njobs or --nthreads <integer> : Specify the number of
        jobs to be used to compute the simulation
                By default: all available threads are used

--chunkSize <integer> : Specify the chunk size to be used for
        parallel computing. If a negative number is given, then its
        absolute value is used as starting size of the dynamic chunk-size strategy.
        Positive numbers specify the size for a static chunk-size strategy
                By default: 32

--warehouseFactor <integer> : Specify the warehouse factor.
        The number of tasks in the warehouse would be k times the
        number of workers. The greater the factor, the less the
        probability of idle cores but the greater the memory consumption.
                By default: 4

--rebuildScene : Force scene rebuild even when a previously
        built scene is available
                By default: previous scene is used if found

--kdt <integer> : Specify the type of KDTree to be built for for the scene
        Using 1 is for the simple KDTree based on median  balancing, 2 for
        the SAH based KDTree, 3 for the SAH with best axis
        based KDTree and 4 (default) for a fast SAH approximation

--kdtJobs <integer> : Specify the number of threads to be used for building the KDTree.
        If 1, then the KDTree will be built in a sequential fashion
        If >1, then the KDTree will be built in a parallel fashion
        If 0, then the KDTree will be built using as many threads as available

--kdtGeomJobs <integer> : Specify the number of threads to be used for building the
        upper nodes of the KDTree (geometry-level parallelization).
        If 1, then there is no geometry-level parallelization
        If >1, then geometry-level parallelization uses as many threads as specified.
        If 0 (default), then geometry-level parallelization uses
        as many threads as node-level.

--sahNodes <integer> : Specify how many nodes must be used by the
        Surface Area Heuristic when building a SAH based KDTree
        For the SAH KDTree it is recommended to be 21.
        More nodes lead to a best search process
        to find split position, at the expenses of a
        greater computational cost. When using a fast SAH
        approximation it is recommended to set this to 32 (default).

--disablePlatformNoise : Disable platform noise, no matter
        what is specified on XML files
                By default: XML specifications are considered

--disableLegNoise : Disable leg noise, no matter what is
        specified on XML files
                By default: XML specifications are considered

--logFile : Logging will be outputted to a file, not only
        to standard output.
                By default: logging will be written to standard output

--logFileOnly : Logging will be outputted ONLY to a file
        By default: logging will be outputted to standard output

--silent : Disable logging output
        By default: only information and errors are reported

-q or --quiet : Specify the verbosity level to errors only
        By default: only information and errors are reported

-vt : Specify the verbosity level to time and errors only
        By default: only information and errors are reported

-v : Specify the verbosity level to errors, information and warnings
        By default: only information and errors are reported

-v2 or -vv : Specify the verbosity level to report all messages
        By default: only information and errors are reported
```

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