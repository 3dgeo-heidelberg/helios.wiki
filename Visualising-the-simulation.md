# Visualisation with `helios.py`

`Helios++` laser scanning simulations can be visualised with the python script located at `pyhelios_demo/helios.py` using the python bindings. 

Copy `helios.py` `pyhelios_argparser.py` and `pyh_obj.py` from the `pyhelios_demo`-folder to your helios root directory to run. 

The script takes the same arguments as the `HELIOS++` command line call ([Optional arguments](First-steps#optional-arguments)).

The example below shows how to execute the same survey with the standard command line call, and with the python script and live simulation visualisation. 

**Command line**:

```console
run\helios data\surveys\toyblocks\als_toyblocks.xml --lasOutput
```

**Python**:

```console
python helios.py data\surveys\toyblocks\als_toyblocks.xml --lasOutput
```

## Results

Upon running the script, a new window opens, which shows the trajectory and the scanned points live using [Open3D](http://www.open3d.org/).

![Simulation2_2_cropped](https://user-images.githubusercontent.com/41050948/108779694-8e097d80-7567-11eb-8c63-2b30bb85a920.gif)

Once the simulation is completed, the window remains open and interactive, allowing the user to take a closer look at the results.

The visualization can be disabled, leaving only the pyhelios simulation itself, using the flag `-o3d`.



---------------------------------------------------------------------------------------------------------------------------------------------------


**Script is still in development! If you encounter any issues please do not hesitate to create an issue and assign it to github user `mark-searle99`.**


---------------------------------------------------------------------------------------------------------------------------------------------------
