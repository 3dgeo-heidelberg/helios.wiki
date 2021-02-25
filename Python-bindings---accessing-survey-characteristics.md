Once we loaded a survey as shown in [python bindings](python-bindings), we have numerous options to obtain and change the characteristics of all components of our simulation.

# The survey

```python
# obtain survey path, name
survey_path = sim.getSurveyPath()
survey = sim.getSurvey()
survey_name = survey.name
```

We can also obtain the survey length, i.e. the distance through all waypoints. If the survey has not been running yet, `survey.getLength()` will return 0.0. We can calculate the length of a loaded survey of a simulation which was built but not started with `survey.calculateLength()`. 

```python
survey.calculateLength()
length = survey.getLength()
```

If the survey was already started, the length will automatically be calculated and `survey.getLength()` returns the survey length. 

# The Scanner

```python
scanner = sim.getScanner()
# print scanner characteristics (device, average power, beam divergence, wavelength, atmospheric visibility)
print(scanner.toString()
```
Example output:
```console
'Scanner: riegl_vq-880g Power: 4.000000 W Divergence: 0.300000 mrad Wavelength: 1064 nm Visibility: 23.000000 km'
```
They can also individually accessed:
```python
scanner.deviceId
scanner.averagePower
scanner.beamDivergence
scanner.wavelength*1000000000 # has to be converted from m to nm
scanner.visibility
```

Some more properties:
```python
scanner.numRays                              # number of subsampling rays
scanner.pulseLength_ns
list(scanner.getSupportedPulseFrequencies()) # supported pulse frequencies of the scanner
```

## Scanner head

## Beam deflector

## Beam detector