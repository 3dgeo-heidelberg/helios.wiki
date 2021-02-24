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
    0,          # Num Threads - 0 by default
    True,       # LAS output - False by default
    False,      # ZIP output - False by default
    )

# Enable final output.
sim.finalOutput = True    # True by default
sim.exportToFile = True   # True by default
```

```python
sim.loadSurvey(
        True,       # Leg Noise Disabled FLAG      - False by default
        True,       # Rebuild Scene FLAG           - False by default
        False,      # Write Waveform FLAG          - False by default
        False,      # Calc Echowidth FLAG          - False by default
        False,      # Full Wave Noise FLAG         - False by default
        True        # Platform Noise Disabled FLAG - True by default
    )
```

# Starting and pausing and simulation status

A built simulation is started with

```python
sim.start()
```

With various functions, we can find out the simulation status.
- `sim.isStarted()`
- `sim.isRunning()`
- `sim.isPaused()`
- `sim.isStopped()`
- `sim.isFinished()`

Example:
```python
if sim.isStarted():
    print('Simulation has started!')
```
Output:
```
Simulation has started!
```

Simulations can be paused, resumed and stopped:
- `sim.start()`
- `sim.pause()`
- `sim.stop()`

Example:
```python
import time

time.sleep(10)
sim.pause()

if sim.isPaused():
    print('Simulation is paused!')
    
if not sim.isRunning():
    print('Simulation is not running.')
    
time.sleep(5)
sim.resume()

if sim.isRunning():
    print('Simulation has resumed!')

if sim.isFinished():
    print('Simulation has finished.') 
```

Output:
```
Simulation is paused!
Sim is not running.
Simulation has resumed!
Simulation has finished.
```