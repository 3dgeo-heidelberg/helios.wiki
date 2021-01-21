# Survey definition

The survey XML file contains references to the components needed to build a simulation: The scene, the platform and the scanner. It also contains waypoint information needed to define the scan positions or trajectory. For an overview of all possible tags and parameters in the survey XML, go to [XML Tag and Parameter Summary](Survey#xml-tag-and-parameter-summary) at the bottom of the page.

Linking to the different components is done by specifying the absolute or relative path of the respective XML file in the `<survey>` tag, followed by a hash (#) and the ID of the entry:

```xml
<survey name="toyblocks_als" 
        platform="data/platforms.xml#sr22"
        scanner="data/scanners_als.xml#riegl_vq-880g"
        scene="data/scenes/toyblocks/toyblocks_scene.xml#toyblocks_scene">
```

Optionally, a `seed` can be specified in the `<survey>`-tag to control random numbers. This is explained in detail on the page on [error sources and randomness control](Error-sources-and-randomness-control).

## Scanner settings


## Fullwave settings
The `FWFSettings`-tag is used to configure the discretization of the full waveform in space and time and the window size for the peak detection. The parameters are explained in detail on the pages on [scanners](Scanners#full-waveform-simulation) and [fullwave processing](Fullwave).

## Leg definition
For each scan position or waypoint, a `<leg>` is defined. Within this tag, platform position is provided in the tag `<platformSettings>`. For dynamic platforms, at least two legs have to be defined corresponding to the start and stop way point and the speed between two waypoints is set with the parameter `movePerSec_m`. The direction of movement is determined by the position of the next waypoint. The `onGround` parameter is useful for terrestrial surveys. It is "false" by default, but when set to "true", the platform is automatically placed onto the ground regardless of the specified z-coordinate. The ground is determined as the lowest z-coordinate in the data at the xy-position of the leg. Specifically for the copter-platform, a turn mode can be specific (`smoothTurn` or `stopAndTurn`), which is explained and visualized in [Platforms](Platforms).

Scanner settings for each leg are defined in the `<scannerSettings>`-tag. This includes the scanner activity, pulse frequency, scan angle, scan frequency, head rotation and trajectory output. The settings are explained on the page on [scanner settings](Scanners#scanner-settings).

The full survey file may look like this (`data/surveys/demo/als_hd_demo_tiff.xml`):

```xml
<?xml version="1.0" encoding="UTF-8"?>
<document>
    <survey name="als_hd_demo" scene="data/scenes/demo/hd_demo.xml#hd_demo" platform="data/platforms.xml#sr22" scanner="data/scanners_als.xml#leica_als50-ii">
    <!-- platform: Plane, deflector: oscillating -->
    <FWFSettings beamSampleQuality="3" binSize_ns="0.25" winSize_ns="1"/>

	<leg>
		<platformSettings  x="474500" y="5474500" z="1500.000" onGround="false" movePerSec_m="150"/>
		<scannerSettings  active="true" pulseFreq_hz="150000" scanAngle_deg="60" scanFreq_hz="50" trajectoryTimeInterval_s="0.05"/>
	</leg>
		
	<leg>
		<platformSettings  x="490000" y="5474500" z="1500.000" onGround="false" movePerSec_m="150"/>
		<scannerSettings  active="false" pulseFreq_hz="150000" scanAngle_deg="60" scanFreq_hz="50" trajectoryTimeInterval_s="0.05"/>
	</leg>

	<leg>
		<platformSettings  x="474500" y="5473500" z="1500.000" onGround="false" movePerSec_m="150"/>
		<scannerSettings  active="true" pulseFreq_hz="150000" scanAngle_deg="60" scanFreq_hz="50" trajectoryTimeInterval_s="0.05"/>
	</leg>
		
	<leg>
		<platformSettings  x="490000" y="5473500" z="1500.000" onGround="false" movePerSec_m="150"/>
		<scannerSettings  active="false" pulseFreq_hz="150000" scanAngle_deg="60" scanFreq_hz="50"  trajectoryTimeInterval_s="0.05"/>
	</leg>

    </survey>
</document>
```

## XML Tag and Parameter Summary

### `<scannerSettings [...]>` tag
| Attribute | Default value | Comment |
| ------ | ------ | ------ |
| `id` | - | ID by which the settings can be called by the individual legs, **REQUIRED**  |
| `active` | true | Boolean |
| `pulseFreq_hz` | 0  | |
| `scanFreq_hz` | 0 | |
| `scanAngle_deg` | 0 | (Vertical) half scan angle, recommended for ALS surveys |
| `headRotatePerSec_deg` | 0 | Recommended for TLS surveys |
| `headRotateStart_deg` | 0 | Recommended for TLS surveys |
| `headRotateStop_deg` | 0 | Recommended for TLS surveys |

### `<survey [...]>` tag

| Attribute | Default value | Comment |
| ------ | ------ | ------ |
| `name` | - | Path to XML, followed by a hash (#) and the entry-ID, **REQUIRED**  | 
| `platform` | - | Path to XML, followed by a hash (#) and the entry-ID, **REQUIRED** | 
| `scanner` | - | Path to XML, followed by a hash (#) and the entry-ID, **REQUIRED** | 
| `scene` | - | Path to XML, followed by a hash (#) and the entry-ID, **REQUIRED** | 
| `seed` | randomly computed | see [Error sources and randomness control](Error-sources-and-randomness-control) | 

### `<FWFSettings [...]>` tag within the `<survey>` tag

| Attribute | Default value | Comment |
| ------ | ------ | ------ |
| `beamSampleQuality` | 3 | discretization in space, see [Fullwave](Fullwave) |
| `binSize_ns` | 0.25 | discretization in time |
| `maxFullwaveRange_ns` | 0 | maximum time to record for a single pulse. 0 means no limit (wait for last pulse). |
| `winSize_ns` | `pulseLength_ns`/4 | `pulseLength` as defined for the scanner (in the scanner XML) |

### `<leg>` tag(s) within the `<survey>` tag

### `<platformSettings [...]>` within `<leg>` tag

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

### `scannerSettings [...]>` within `<leg>` tag

| Attribute | Default value | Comment |
| ------ | ------ | ------ |
| `template` | - | ID of the scanner settings which were globally defined in the beginning of the `<document>` |
| `active` | true | Boolean |
| `pulseFreq_hz` | 0  | |
| `scanFreq_hz` | 0 | |
| `scanAngle_deg` | 0 | (Vertical) half scan angle, recommended for ALS surveys |
| `verticalAngleMin_deg` | 0 | Recommended for TLS surveys, see also [Scanner settings](Scanners#scanner-settings) |
| `verticalAngleMax_deg` | 0 | Recommended for TLS surveys |
| `headRotatePerSec_deg` | 0 | Recommended for TLS surveys |
| `headRotateStart_deg` | 0 | Recommended for TLS surveys |
| `headRotateStop_deg` | 0 | Recommended for TLS surveys |
| `trajectoryTimeInterval_s` | 0.0 | 0 means no trajectory output |
