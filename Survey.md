# Survey definition

The survey XML file contains references to the components needed to build a simulation: The scene, the platform and the scanner. It also contains waypoint information needed to define the scan positions or trajectory. For an overview of all possible tags and parameters in the survey XML, go to [XML Tag and Parameter Summary](Survey#xml-tag-and-parameter-summary) at the bottom of the page.

Linking to the different components is done by specifying the absolute or relative path of the respective XML file in the `<survey>` tag, followed by a hash (#) and the ID of the entry:

```xml
<survey name="toyblocks_als" 
        platform="data/platforms.xml#sr22"
        scanner="data/scanners_als.xml#riegl_vq-880g"
        scene="data/scenes/toyblocks/toyblocks_scene.xml#toyblocks_scene">
```

Optionally, a `seed` can be specified in the `<survey>`-tag to control random numbers. This is explained in detail on the page [Error sources and randomness control](Error-sources-and-randomness-control).

## Scanner settings and platform settings
Scanner settings and platform settings are defined at the document level **before** the `<survey>`-tag and/or within the `<leg>`-tags.
Setting one or more templates with defined scanner settings at the beginning of the file enables the reuse of these settings for the different legs. Within the `<scannerSettings>` or `<platformSettings>` in each `<leg>`, the globally defined settings can be referenced by an ID using the `template` parameter.
Additionally, all settings can be given explicitly in the `<scannerSettings>` and `platformSettings` of the `<leg>`. If the same setting is defined in a template and in a `leg` which uses the template, the value that is given in the leg is taken. 
So the priority is always: Leg -> Template -> Default

```xml
<?xml version="1.0"?>
<document>
        <platformSettings id="platform1" z="35.000" onGround="false" movePerSec_m="5" stopAndTurn="true"/>
        <scannerSettings id="scanner1" active="true" pulseFreq_hz="100000" scanAngle_deg="90" scanFreq_hz="50" trajectoryTimeInterval_s="0.05"/>
	<survey name="toyblocks_uls_stopturn" platform="data/platforms.xml#quadcopter" scanner="data/scanners_als.xml#riegl_vux-1uav" scene="data/scenes/toyblocks/toyblocks_scene.xml#toyblocks_scene">
	<!-- platform: quadcopter, deflector: rotating, stop and turn-mode
        OPTIONAL: detectorSettings and FWFSettings, examples below
            <detectorSettings accuracy_m="0.001" rangeMin_m="1.5" rangeMax_m="200"/>
            <FWFSettings winSize_ns="1.5" beamSampleQuality="3"/> -->
                <!-- leg000 -->
		<leg>
			<platformSettings template="platform1" x="-80.0" y="-50.0"/>
			<scannerSettings template="scanner1"/>
		</leg>
                <!-- leg001 -->
		<leg>
			<platformSettings template="platform1" x="80.0" y="-50.0"/>
			<scannerSettings template="scanner1"/>
		</leg>
                <!-- leg002 -->
		<leg>
			<platformSettings template="platform1" x="-80.0" y="50.0"/>
			<scannerSettings template="scanner1" pulseFreq_hz="300000"/>
		</leg>
                <!-- leg003 -->
		<leg>
			<platformSettings template="platform1" x="80.0" y="50.0"/>
			<scannerSettings template="scanner1" active="false"/>
		</leg>
	</survey>
</document>
```
In this example, the `platformSettings` template "platform1" is used for all flight lines (legs), so only the x and y position have to be specified for each leg. Furthermore, all legs use the template "scanner1" for the `scannerSettings`. For leg002, the pulse frequency is increased to 300 kHz. Hence, the pulse prequency defined in the template is overridden, all other settings (scan frequency, scan angle, etc.) remain as defined in the template.

## Detector settings
In the `detectorSettings`-tag, the accuracy, minimum range and maximum range of the detector can be specified. The `detectorSettings` are defined within the `survey` tag. 

```xml
<detectorSettings accuracy_m="0.001" rangeMin_m="5" rangeMax_m="600"/>
```

## Fullwave settings
The `FWFSettings`-tag is used to configure the discretization of the full waveform in space and time and the window size for the peak detection. The parameters are explained in detail on the pages [Scanners](Scanners#full-waveform-simulation) and [Fullwave processing](Fullwave). The `FWFSettings` are defined within the `survey` tag. 

## Leg definition
For each scan position or waypoint, a `<leg>` is defined. Optionally, a `stripId` can be assigned to a `leg`. Legs with the same `stripId` will be grouped and their simulated point cloud is written to a single output file, named by the `stripId`. Legs with no `stripId` are considered as separate strips and their outputs are numbered consecutively (`leg000`, `leg001`, etc.).
Within the `<leg>` tag, the platform position is provided in the tag `<platformSettings>`. For dynamic platforms, at least two legs have to be defined corresponding to the start and stop waypoints and the speed between two waypoints is set with the parameter `movePerSec_m`. The direction of movement is determined by the position of the next waypoint. The `onGround` parameter is useful for terrestrial surveys. It is "false" by default, but when set to "true", the platform is automatically placed onto the ground regardless of the specified z-coordinate. The ground is determined as the lowest z-coordinate in the data at the xy-position of the leg. Specifically for the copter-platform, a turn mode can be specific (`smoothTurn` or `stopAndTurn`), which is explained and visualized in [Platforms](Platforms).

Scanner settings for each leg are defined in the `<scannerSettings>`-tag. This includes the scanner activity, pulse frequency, scan angle, scan frequency, head rotation and trajectory output. They can also be loaded from a template, which is defined in the beginning of the `<document>` **before** the `<survey>`-tag. The settings are explained on the page [Scanner settings](Scanners#scanner-settings).

**IMPORTANT NOTE**: There are several bugs with the multicopter platform, like legs not ending when using slowdownEnabled ([#22](https://github.com/3dgeo-heidelberg/helios/issues/22), [#37](https://github.com/3dgeo-heidelberg/helios/issues/37)) or the user-defined speed (`movePerSec_m`) not being used. We advise to use the `linearpath` platform instead. In the *platforms.xml*, this could look like that:

```xml
	<platform id="copter_linearpath" name="Quadrocopter UAV" type="linearpath">
		<scannerMount x="0" y="0" z="0.2">
			<rot axis="x" angle_deg="180" />
			<rot axis="z" angle_deg="175" />
		</scannerMount>
	</platform>
```

This platform would be compatible with e.g., the `riegl_vux-1uav`. Using the rotations in the `scannerMount`, the copter pitch during forward movement is simulated.

## XML Tag and Parameter Summary

### `<scannerSettings [...]>` tag
| Attribute | Default value | Comment |
| ------ | ------ | ------ |
| `id` | - | ID by which the settings can be loaded for the individual legs, **REQUIRED**  |
| `active` | true | Boolean |
| `pulseFreq_hz` | First value of the list of `pulseFreq_hz` as defined in the scanner XML file (see [scanner XML file](https://github.com/3dgeo-heidelberg/helios/wiki/Scanners#scanner-system-definitions)). | |
| `scanFreq_hz` | 0 | |
| `beamDivergence_rad` | 0.0003 | |
| `scanAngle_deg` | 0 | (Vertical) half scan angle, recommended for ALS surveys |
| `verticalAngleMin_deg` | 0 | Recommended for TLS surveys, see also [Scanner settings](Scanners#scanner-settings) |
| `verticalAngleMax_deg` | 0 | Recommended for TLS surveys |
| `headRotatePerSec_deg` | 0 | Recommended for TLS surveys |
| `headRotateStart_deg` | 0 | Recommended for TLS surveys |
| `headRotateStop_deg` | 0 | Recommended for TLS surveys |
| `trajectoryTimeInterval_s` | 0.0 | 0 means no trajectory output |


### `<survey [...]>` tag

| Attribute | Default value | Comment |
| ------ | ------ | ------ |
| `name` | - | Path to XML, followed by a hash (#) and the entry-ID, **REQUIRED**  | 
| `platform` | - | Path to XML, followed by a hash (#) and the entry-ID, **REQUIRED** | 
| `scanner` | - | Path to XML, followed by a hash (#) and the entry-ID, **REQUIRED** | 
| `scene` | - | Path to XML, followed by a hash (#) and the entry-ID, **REQUIRED** | 
| `seed` | randomly computed | see [Error sources and randomness control](Error-sources-and-randomness-control) | 

### `<detectorSettings [...]/>` tag within the `<survey>` tag

| Attribute | Default value | Comment |
| ------ | ------ | ------ |
| `accuracy_m` | 0.0 |  |
| `rangeMin_m` | 0.0 |  |
| `rangeMax_m` | inf |  |

### `<FWFSettings [...]/>` tag within the `<survey>` tag

| Attribute | Default value | Comment |
| ------ | ------ | ------ |
| `beamSampleQuality` | 3 | discretization in space, see [Fullwave](Fullwave) |
| `binSize_ns` | 0.25 | discretization in time |
| `maxFullwaveRange_ns` | 0 | maximum time to record for a single pulse. 0 means no limit (wait for last pulse). |
| `pulseLength_ns` | 4 |  |
| `winSize_ns` | `pulseLength_ns`/4 | `pulseLength` as defined in the FWFSettings of the survey (see above) or of the scanner (scanner XML files) |

### `<leg>` tag(s) within the `<survey>` tag

| Attribute | Default value | Comment |
| ------ | ------ | ------ |
| `stripId` | - | Legs with the same `stripId` will be grouped and written to a single output file, named by the `stripId`. Legs with no `stripId` are considered as separate strips and numbered consecutively (`leg000`, `leg001`, etc.). |

### `<platformSettings [...]/>` within the `<leg>` tag

| Attribute | Default value | Comment |
| ------ | ------ | ------ |
| `x` | 0 |  |
| `y` | 0 |  |
| `z` | 0 |  |
| `onGround` | false | Boolean |
| `movePerSec_m` | 70.0 | Ignored for static platforms |
| `stopAndTurn` | true | Boolean, specific to multicopter |
| `smoothTurn` | false | Boolean, specific to multicopter |
| `slowdownEnabled` | true | Boolean, specific to multicopter |
| `yawAtDeparture_deg` | Align to 2nd waypoint | Specific to multicopter |

### `scannerSettings [...]/>` within the `<leg>` tag

| Attribute | Default value | Comment |
| ------ | ------ | ------ |
| `template` | - | ID of the scanner settings which were globally defined in the beginning of the `<document>`. If an ID is specified, the settings of the template are used, unless they are overwritten by specifying further settings (see below) within the `leg`s `scannerSettings`. |
| `active` | true | Boolean |
| `pulseFreq_hz` | First value of the list of `pulseFreq_hz` as defined in the scanner XML file (see [scanner XML file](https://github.com/3dgeo-heidelberg/helios/wiki/Scanners#scanner-system-definitions)). | |
| `scanFreq_hz` | 0 | |
| `beamDivergence_rad` | 0.0003 | |
| `scanAngle_deg` | 0 | (Vertical) half scan angle, recommended for ALS surveys |
| `verticalAngleMin_deg` | 0 | Recommended for TLS surveys, see also [Scanner settings](Scanners#scanner-settings) |
| `verticalAngleMax_deg` | 0 | Recommended for TLS surveys |
| `headRotatePerSec_deg` | 0 | Recommended for TLS surveys |
| `headRotateStart_deg` | 0 | Recommended for TLS surveys |
| `headRotateStop_deg` | 0 | Recommended for TLS surveys |
| `trajectoryTimeInterval_s` | 0.0 | 0 means no trajectory output |
