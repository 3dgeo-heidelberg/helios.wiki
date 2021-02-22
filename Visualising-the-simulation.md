# Visualisation with `pyhelios_script.py`

`Helios++` laser scanning simulations can be visualised with the python script `pyhelios_demo/pyhelios_script.py` using the python bindings.

The script takes the same arguments as the `HELIOS++` command line call ([Optional arguments](First-steps#optional-arguments)) and three additional arguments specifying the type of visualisation.
The example below shows how to execute the same survey with the standard command line call and using the python script:

**Command line**:

```console
run\helios data\surveys\toyblocks\als_toyblocks.xml --lasOutput
```

**Python**:

```console
python pyhelios_demo\pyhelios_script data\surveys\toyblocks\als_toyblocks.xml --lasOutput -o3d
```

## Plot the trajectory live

Matplotlib

## Plot the resulting point cloud and trajectory after execution

Polyscope

## Plot the simulation and trajectory live

Open3D

![Simulation2_2_cropped](https://user-images.githubusercontent.com/41050948/108779694-8e097d80-7567-11eb-8c63-2b30bb85a920.gif)