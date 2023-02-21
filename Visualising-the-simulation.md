# Visualisation with `helios.py`

`HELIOS++` laser scanning simulations can be visualised with the python script located at `run/helios.py` using the python bindings. 

The script takes the same arguments as the `HELIOS++` command line call ([Optional arguments](First-steps#optional-arguments)).

The example below shows how to execute the same survey with the standard command line call, and with the python script and live simulation visualisation. 

**Command line**:

```console
run\helios data\surveys\toyblocks\als_toyblocks.xml --lasOutput
```

**Python**:

```console
python run\helios.py data\surveys\toyblocks\als_toyblocks.xml --lasOutput -o3d
```

## Results

Upon running the script, a new window opens, which shows the trajectory and the scanned points live using [Open3D](http://www.open3d.org/).

![Simulation2_2_cropped](https://user-images.githubusercontent.com/41050948/108779694-8e097d80-7567-11eb-8c63-2b30bb85a920.gif)

Once the simulation is completed, the window remains open and interactive, allowing the user to take a closer look at the results.

The visualization can be disabled, leaving only the pyhelios simulation itself, using the flag `-o3d`.

## Note
`helios.py` requires some additional packages, as you will notice from `ImportError`s when starting the script for the first time. We provide a [Anaconda/Miniconda](https://docs.conda.io/en/latest/miniconda.html) environment file in the root directory (`conda-environment.yml`) to facilitate easy setup. In the Anaconda Command Prompt, navigate to the folder and run:

```console
conda env create -f conda-environment.yml -n pyhelios-environment
```

to create the environment (here called `pyhelios-environment`) and then

```console
conda activate pyhelios-environment
```

to start.



---------------------------------------------------------------------------------------------------------------------------------------------------


**Script is still in development! If you encounter any issues please do not hesitate to create an issue and assign it to github user `mark-searle99`.**


---------------------------------------------------------------------------------------------------------------------------------------------------
