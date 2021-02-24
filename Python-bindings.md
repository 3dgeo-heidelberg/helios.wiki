This page will give an introduction on using `HELIOS++` python bindings with `pyhelios`. `pyhelios` allows to:

* Access and modify simulation configurations
* Launch one or multiple simulations from your python script
* Read point measurements and process further in combination with other python modules

Until full documentation is provided, check out the `pyhelios` demos in the `extra` directory.

# Importing pyhelios

For the precompiled distribution, `pyhelios.pyd` is located in the `run`-folder. To find and import the file in a python script, the run path has to be added to the python path.

```python
# Change working directory to helios path and configure runpath within pyhelios.
helios_path = 'H:/helios-plusplus-win'
helios_run_path = 'run/'

# Change working directory.
os.chdir(helios_path)

# Add run path to python path.
sys.path.append(helios_run_path)

# PyHelios import
import pyhelios
```

# Configure simulation context and build a simulation

```python
# Sim context.
# Set logging.
pyhelios.loggingQuiet()
# pyhelios.loggingSilent()
# pyhelios.loggingDefault()
# pyhelios.loggingVerbose()
# pyhelios.loggingVerbose2()

# Set seed for default random number generator.
pyhelios.setDefaultRandomnessGeneratorSeed("123")

# print current helios version
print(pyhelios.getVersion())
```

```python
# Build simulation parameters
sim = pyhelios.Simulation(
    'data/surveys/' + survey_path, # surveyPath
    'assets/',                     # assetsPath
    'output/',                     # outputPath
    0,          # Num Threads
    True,       # LAS output
    False,      # ZIP output
    )

# Enable final output.
sim.finalOutput = True
```

```python
sim.loadSurvey(
        True,       # Leg Noise Disabled FLAG
        True,       # Rebuild Scene FLAG
        False,      # Write Waveform FLAG
        False,      # Calc Echowidth FLAG
        False,      # Full Wave Noise FLAG
        True        # Platform Noise Disabled FLAG
    )
```