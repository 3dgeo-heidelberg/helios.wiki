# Visualisation with `pyhelios_script.py`

`Helios++` laser scanning simulations can be visualised with the python script located at `pyhelios_demo/pyhelios_script.py` using the python bindings. Copy `pyhelios_script.py` and `pyhelios_argparser.py` from the `pyhelios_demo`-folder to your helios root directory to run. 

The script takes the same arguments as the `HELIOS++` command line call ([Optional arguments](First-steps#optional-arguments)), and three additional arguments specifying the type of visualisation.
The example below shows how to execute the same survey with the standard command line call, and with the python script and live simulation visualisation. 

**Command line**:

```console
run\helios data\surveys\toyblocks\als_toyblocks.xml --lasOutput
```

**Python**:

```console
python pyhelios_script data\surveys\toyblocks\als_toyblocks.xml --lasOutput -o3d
```

## Plot the trajectory live

[...]

## Plot the resulting point cloud and trajectory after execution

With the optional argument `-ps`, the resulting point cloud and the trajectory are visualised after the simulation run using [Polyscope](https://polyscope.run/py/). This requires polyscope to be installed in the python environment.

### Installing from PyPi:

```console
python -m pip install polyscope
```


### Installing from Conda:

```console
conda install -c conda-forge polyscope

```

### Example output for ALS toyblocks demo:

```console
python pyhelios_demo\pyhelios_script.py data\surveys\toyblocks\als_toyblocks.xml -ps
```

[[https://user-images.githubusercontent.com/41050948/108845210-694fed00-75dd-11eb-90ac-cc3d740f6b89.png|width=600px]]


## Plot the simulation and trajectory live

With the optional argument `-o3d`, a new window opens, which shows the trajectory and the scanned points live using [Open3D](http://www.open3d.org/). 

![Simulation2_2_cropped](https://user-images.githubusercontent.com/41050948/108779694-8e097d80-7567-11eb-8c63-2b30bb85a920.gif)