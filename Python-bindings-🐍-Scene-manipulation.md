If you are just getting started with `pyhelios`, we recommend to read the [pyhelios: Getting-Started](Python-bindings-🐍-getting-started) page first. In the following, we will explain how to manipulate [Scene](Scene) objects using the `Python` bindings.

# Transformations

With `pyhelios`, we can add coordinate transformation filters to the entire scene or to individual sceneparts. They can be applied with the `SimulationBuilder`. We first create a `SimulationBuilder` object as shown in [pyhelios: Getting-Started](Python-bindings-🐍-getting-started), using `tls_arbaro_demo.xml` as our demo survey.

```python
import pyhelios 

pyhelios.loggingQuiet()
# Build simulation parameters
simBuilder = pyhelios.SimulationBuilder(
        'data/surveys/demo/tls_arbaro_demo.xml',
        'assets/',
        'output/'
    )
simBuilder.setNumThreads(0)
simBuilder.setLasOutput(True)
simBuilder.setZipOutput(True)
```

## Rotate

The `addRotateFilter()` function takes five arguments: the real term and the three imaginary terms of the rotation quaternion, and the ID of the scenepart to be rotated. If the entire scene should be rotated, an empty string can be provided.

General rotation of the entire scene:
```python
from math import pi, cos, sin

# 90 degree rotation about z axis
q0 = cos(90/2)
q1 = 0
q2 = 0
q3 = sin(90/2)
simBuilder.addRotateFilter(q0, q1, q2, q3, "") 
```

Rotation of a specific scenepart:

```python
from math import pi, cos, sin

q0 = cos(90/2)
q1 = 0
q2 = 0
q3 = sin(90/2)
sp_id = "1" # First element in the scene XML file or the element, for which <part id="1"> was explicitly defined
simBuilder.addRotateFilter(q0, q1, q2, q3, sp_id)
```

## Translate

The `addTranslateFilter` function takes four arguments: The magnitude of translation in x, y and z direction, and the scenepart ID.

```python
t = [0, 0, 2] #translate upwards by two units
sp_id = "1" # First element in the scene XML file or the element, for which <part id="1"> was explicitly defined
simBuilder.addTranslateFilter(t[0], t[1], t[2], sp_id)
```

## Scale

The `addScaleFilter` function takes two arguments: The scaling factor and the scenepart ID.

```python
s = 5    # scale by factor 5
sp_id = "1" # First element in the scene XML file or the element, for which <part id="1"> was explicitly defined
simBuilder.addScaleFilter(s, sp_id) 
```

After this, we can build the survey: 

```python
simB = simBuilder.build()
```

The `build()`-function returns a `SimulationBuild` object.

# The survey
Once we built a survey, we have numerous options to obtain and change the characteristics of all components of our simulation. Note that after the steps above, `simB` is a `SimulationBuild` object. To access the `Simulation` itself, we have to call `simB.sim`. 

```python
# obtain survey path and name
survey_path = simB.sim.getSurveyPath()
survey = simB.sim.getSurvey()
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
scanner = simB.sim.getScanner()
# print scanner characteristics (device, average power, beam divergence, wavelength, atmospheric visibility)
print(scanner.toString())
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

```python
head = scanner.getScannerHead()
# get scanner rotation speed and range (TLS)
head.rotatePerSec
head.rotateRange
head.getMountRelativeAttitude().q0     # getMountRelativeAttitude() yields a pyhelios rotation (quaternion)
head.getMountRelativeAttitude().q1
head.getMountRelativeAttitude().q2
head.getMountRelativeAttitude().q3
head.getMountRelativeAttitude().getAngle()
head.getMountRelativeAttitude().getAxis().x
head.getMountRelativeAttitude().getAxis().y
head.getMountRelativeAttitude().getAxis().z
```

## Beam deflector

```python
deflector = scanner.getBeamDeflector()
```

## Beam detector


```python
detector = scanner.getDetector()
detector.accuracy
detector.rangeMin
```

## Scanner fullwave settings

Note, that these can be overwritten in the `scannerSettings` of a leg. 

```python
scanner.fwfSettings.binSize_ns
scanner.fwfSettings.winSize_ns
scanner.fwfSettings.beamSampleQuality
```


# Legs

Each leg has scanner settings and platform settings, like in the XML file (see [XML tag and parameter summary](https://github.com/3dgeo-heidelberg/helios/wiki/Survey#xml-tag-and-parameter-summary)), which can be accessed and changed with `pyhelios`.

```python
import numpy as np

# get the first leg
leg = simB.sim.getLeg(0)

# scanner settings
leg.getScannerSettings().active        # boolean; True or False
leg.getScannerSettings().pulseFreq
leg.getScannerSettings().scanAngle     # in radians
scanAngle_deg = leg.getScannerSettings().scanAngle * 180 / np.pi
leg.getScannerSettings().verticalAngleMin
leg.getScannerSettings().verticalAngleMax
leg.getScannerSettings().scanFreq
leg.getScannerSettings().beamDivAngle
leg.getScannerSettings().pulseLength
leg.getScannerSettings().trajectoryTimeInterval
leg.getScannerSettings().headRotateStart
leg.getScannerSettings().headRotateStop
leg.getScannerSettings().headRotatePerSec
```

Scanner Settings may be defined through a template (see [Scanner settings](https://github.com/3dgeo-heidelberg/helios/wiki/Survey#scanner-settings)). The template can be accessed for a given ScannerSettings instance:

```
ss = leg.getScannerSettings()
if ss.hasTemplate():
    tmpl = ss.getTemplate()
    print(tmpl.id) # Print the template's ID
    # Do other stuff with tmpl here, e.g. modify tempate scanner settings
```

```python
# platform settings
leg.getPlatformSettings().onGround
leg.getPlatformSettings().movePerSec
leg.getPlatformSettings().stopAndTurn        # specific to copter platform 
leg.getPlatformSettings().yawAtDeparture     # specific to copter platform
# position
leg.getPlatformSettings().x
leg.getPlatformSettings().y
leg.getPlatformSettings().z
```

When loading a survey, a shift is applied to the scene and to each leg. We can obtain this shift:

```python
scene = simB.sim.getScene()
shift = scene.getShift()
print('Shift = {x},{y},{z}'
          .format(x=shift.x, 
                  y=shift.y, 
                  z=shift.z))
```
Example output for `data/toyblocks/als_toyblocks.xml`:
```console
Shift = -50.0,-70.0,-0.233912
```

Using a for-loop, we can get all leg positions. Note that we add the `shift` to obtain the coordinates as specified in the XML-file:
```python
for i in range(simB.sim.getNumLegs()):
    leg = simB.sim.getLeg(i)
    print('Leg {n}\tposition = {x},{y},{z}\tactive = {active}'
          .format(n = i,
                  x=leg.getPlatformSettings().x+shift.x, 
                  y=leg.getPlatformSettings().y+shift.y, 
                  z=leg.getPlatformSettings().z+shift.z,
                  active=leg.getScannerSettings().active))
```
Example output for `data/toyblocks/als_toyblocks.xml`:
```console
Leg 0	position = -30.0,-50.0,100.0	active = True
Leg 1	position = 70.0,-50.0,100.0	active = False
Leg 2	position = 70.0,0.0,100.0	active = True
Leg 3	position = -30.0,0.0,100.0	active = False
Leg 4	position = -30.0,50.0,100.0	active = True
Leg 5	position = 70.0,50.0,100.0	active = False
```

We can also use a for-loop to create new legs.
Here an example, where we initiate a simulation with a survey with no legs and then create the legs in the python file.

```python
# pyhelios import
import pyhelios

default_survey_path = 'data/surveys/default_survey.xml'

# default survey (missing platform and scanner definition and not containing any legs)
survey = """
<?xml version="1.0" encoding="UTF-8"?>
<document>
    <survey name="scan_building" scene="data/scenes/toyblocks/toyblocks_scene.xml.xml#toyblocks_scene" platform="data/platforms.xml#sr22" scanner="data/scanners_als.xml#leica_als50">
    </survey>
</document>
"""

with open(os.path.join(helios_path, default_survey_path), "w") as f:
    f.write(survey)

## this is an alternative, direct way to create a simulation object
## while the result is the same, this approach is discouraged because
## no type checking is done, and default values cannot easily be set

sim = pyhelios.Simulation(
    default_survey_path,
    'assets/',
    'output/',
    0,  # Num Threads
    True,  # LAS output FLAG
    False  # Zip output FLAG
)
sim.simFrequency = 10
sim.finalOutput = True
sim.loadSurvey(
    True,  # Leg Noise Disabled FLAG
    True,  # Rebuild Scene FLAG
    False,  # Write Waveform FLAG
    False,  # Calc Echowidth FLAG
    False,  # Full Wave Noise FLAG
    True  # Platform Noise Disabled FLAG
)

waypoints = [
 [ 100. -100.]
 [-100. -100.]
 [-100.  -50.]
 [ 100.  -50.]
 [ 100.    0.]
 [-100.    0.]
 [-100.   50.]
 [ 100.   50.]
 [ 100.  100.]
 [-100.  100.]]
altitude = 100
speed = 150
shift = sim.getScene().getShift()
for j, wp in enumerate(waypoints):
    leg = sim.newLeg(j)
    leg.getPlatformSettings().x = wp[0]-shift.x
    leg.getPlatformSettings().y = wp[1]-shift.y
    leg.getPlatformSettings().z = altitude-shift.z
    leg.getPlatformSettings().movePerSec = speed
    if j % 2 != 0:
        leg.getScannerSettings().active = False
```

Of course, you could set other scanner and platform settings in the for-loop as well!

# The scene

We already learned how to find out the scene shift. There are many more functions to investigate and manipulate the scene. 

```python
scene = simB.sim.getScene()
shift = scene.getShift()
aabb = scene.getAABB()    # get the axis aligned bounding box
# print AABB coordinates
minpos = aabb.getMinVertex().getPosition()
maxpos = aabb.getMaxVertex().getPosition()
print('minpos = ({xmin}, {ymin}, {zmin}), maxpos = ({xmax}, {ymax}, {zmax})'
          .format(xmin=minpos.x, ymin=minpos.y, zmin=minpos.z, xmax=maxpos.x, ymax=maxpos.y, zmax=maxpos.z))
```

We can also create new triangles and detailed voxels 

```python
# To do
```


# The primitive

```python
scene = simB.sim.getScene()
# access a primitive
prim0 = scene.getPrimitive(0) # get first primitive
# we can then access the centroid, the axis aligned bounding box (AABB), the material and more
centr0 = prim0.getCentroid() # coordinates can then be accessed as centr0.x, centr0.y, centr0z
print('prim0 centroid = ({x}, {y}, {z})\n'
          .format(x=centr0.x-shift.x, y=centr0.y-shift.y, z=centr0.z-shift.z))
prim0_aabb = prim0.getAABB()
minpos_p0 = prim0_aabb.getMinVertex().getPosition()
maxpos_p0 = prim0_aabb.getMaxVertex().getPosition()
print('AABB of prim0:\n\tminpos = ({xmin}, {ymin}, {zmin}),\n\tmaxpos = ({xmax}, {ymax}, {zmax})\n'
          .format(xmin=minpos_p0.x-shift.x, ymin=minpos_p0.y-shift.y, zmin=minpos_p0.z-shift.z,
                  xmax=maxpos_p0.x-shift.x, ymax=maxpos_p0.y-shift.y, zmax=maxpos_p0.z-shift.z))
n_vertices = prim0.getNumVertices()
print("Number of vertices: {}".format(n_vertices))
# Each vertex has a position and a normal
for i in range(n_vertices):
    v = prim0.getVertex(i).getPosition()
    n = prim0.getVertex(i).getNormal()
    print("Position of \tvertex {n}:\t({x:.3f}, {y:.3f}, {z:.3f})\n"
          "Normal of \tvertex {n}:\t({nx:.3f}, {ny:.3f}, {nz:.3f})"
         .format(n=i,
                 x=v.x-shift.x,y=v.y-shift.y,z=v.z-shift.z,
                 nx=n.x,ny=n.y,nz=n.z))

# To do: Update(), getIncidenceAngle(), getRayIntersection(), getRayIntersectionDistance()
```

## The Material

```python
scene = simB.sim.getScene()
# access a primitive
prim0 = scene.getPrimitive(0) # get first primitive
mat0 = prim0.getMaterial()
print('Material info:\n'
      'name:\t\t{name}\n'
      'isGround:\t{g}\n'
      'filepath:\t{path}\n'
      'reflectance:\t{ref}\n'
      'specularity:\t{spec}\tspecular exponent:\t{s_e}\n'
      'classification:\t{cl}\n'
      'spectra:\t{spectra}\n'
      'ka0: {ka0:.2f}\tkd0: {kd0:.2f}\tks0: {ks0:.2f}\n'
      'ka1: {ka1:.2f}\tkd1: {kd1:.2f}\tks1: {ks1:.2f}\n'
      'ka2: {ka2:.2f}\tkd2: {kd2:.2f}\tks2: {ks2:.2f}\n'
      'ka3: {ka3:.2f}\tkd3: {kd3:.2f}\tks3: {ks3:.2f}\n'
      .format(name=mat.name,
             g=mat.isGround,
             path=mat.matFilePath,
             ref=mat.reflectance,
             spec=mat.specularity,
             s_e=mat.specularExponent,
             cl=mat.classification,
             spectra=mat.spectra,
             ka0=mat.ka0, ka1=mat.ka1, ka2=mat.ka2, ka3=mat.ka3,
             kd0=mat.kd0, kd1=mat.kd1, kd2=mat.kd2, kd3=mat.kd3,
             ks0=mat.ks0, ks1=mat.ks1, ks2=mat.ks2, ks3=mat.ks3))
```

## The Scenepart

