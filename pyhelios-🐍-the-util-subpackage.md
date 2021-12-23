The `util` subpackage of pyhelios contains a number of utility scripts.

# a) Command line tools

## The XML checker

The `xmlchecker` is a tool to validate XML files against XML style definitions (XSDs) before executing a survey. It is only a Python wrapper around the standard command line call and does not use the Python bindings.

If no errors are found in the XML configurations, the specified survey is executed as usual. Other wise, the XML errors are reported to the user and HELIOS++ is not run.

The script takes the same arguments as the `HELIOS++` command line call ([Optional arguments](First-steps#optional-arguments)).

The example below shows how to execute the same survey with the standard command line call, and with the python script and XML validation. 

**Command line**:

```console
run\helios data\surveys\toyblocks\als_toyblocks.xml --lasOutput
```

**Python**:

```console
python pyhelios\util\xmlchecker.py data\surveys\toyblocks\als_toyblocks.xml --lasOutput
```

## The archiver

You may want to share or publish your simulation, so that others can reproduce it. For this purpose, you can use the tool `archive.py`, which will write 

* the data folder with all sceneparts, scanner-XMLs, platform XMLs, scene-XMLs and survey-XMLs for the specified survey(s)
* the assets folder
* the run folder (from your HELIOS repository or downloaded from GitHub)
* a file `version.txt` containing the version number
[To do: image of folder structure]

Usage example:

```console
python pyhelios\util\archive.py run\helios.exe data\surveys\toyblocks\als_toyblocks.xml my_archive.zip
```

Multiple surveys can be specified by creating an ASCII file with one survey path per line and providing this instead of the survey XML.

Such an ASCII file `my_surveys.txt` may look like this:
```
data\surveys\survey1.xml
data\surveys\survey2.xml
data\surveys\survey3.xml
```

To create the zip-archive, run:

```console
python pyhelios\util\archive.py run\helios.exe my_surveys.txt archive.zip
```

# b) Helper modules for configuring XML files for a simulation

## The scene writer

The scene writer contains a number of functions which facilitate writing scene XMLs, which can then be executed either with `pyhelios` or by running HELIOS++ from the command line.
These functions include:
* adding transformation filters
* adding sceneparts
* creating the scene

Simple usage demo in Python:

```python
from pyhelios.util import scene_writer

filters = scene_writer.add_transformation_filters(translation=[478335.125, 5473887.89, 0.0], rotation=[0, 0, 90], on_ground=-1)

sp = scene_writer.create_scenepart_tiff(r"data/sceneparts/tiff/dem_hd.tif",
                               matfile=r"data/sceneparts/basic/groundplane/groundplane.mtl",
                               matname="None")
sp2 = scene_writer.create_scenepart_obj("data/sceneparts/arbaro/black_tupelo_low.obj", trafofilter=filters)

scene = scene_writer.build_scene("test", "test_scene", [sp, sp2])
print(scene)
```

The output will look like this:
```console
<?xml version="1.0" encoding="UTF-8"?>
<document>
    <scene id="test" name="test_scene">
        
        <part>
            <filter type="geotiffloader">
                <param type="string" key="filepath" value="data/sceneparts/tiff/dem_hd.tif" />
                <param type="string" key="matfile" value="data/sceneparts/basic/groundplane/groundplane.mtl" />
                <param type="string" key="matname" value="None" />
            </filter>
            
        </part>

        <part>
            <filter type="objloader">
                <param type="string" key="filepath" value="data/sceneparts/arbaro/black_tupelo_low.obj up="z" />
            </filter>
            
            <filter type="translate">  
                <param type="integer" key="onGround" value="-1" />
                <param type="vec3" key="offset" value="478335.125;5473887.89;0.0" /> 
            </filter>

            <filter type="rotate">
                <param key="rotation" type="rotation">  
                    <rot angle_deg="0" axis="x"/>  
                    <rot angle_deg="0" axis="y"/>  
                    <rot angle_deg="90" axis="z"/>  
                </param>
            </filter>

        </part>
    </scene>
</document>
```

Check out this [Jupyter Notebook](https://github.com/3dgeo-heidelberg/helios/blob/dev/example_notebooks/arboretum_notebook.ipynb) to see how these functions may be used in a typical workflow.

## The flight planner

The flight planner facilitates the creation of survey files, specifically of the `legs` (or waypoints) of a survey.
The flight planner functionality encompasses:
* create the flight plan (i.e., the waypoints) for given parameters (flight pattern, strip spacing, bounding box of the scan area)
* create waypoints from a shapefile
* plot a flight plan
* compute the distance of a flight
* write the legs for the survey XML file

Simple usage demo in Python:

from pyhelios.util import flight_planner

```python
bbox = [478250, 5473800, 478400, 5473950]
wp, c, dist = flight_planner.compute_flight_lines(bbox, spacing=30, rotate_deg=45, flight_pattern="criss-cross")
plot = flight_planner.plot_flight_plan(wp)
plot.show()
platform_speed = 5
print(f"Flight duration: {dist / platform_speed / 60:.2f} min")
alt = 490
print(str(flight_planner.write_legs(wp, altitude=alt, template_id="uls_template", speed=platform_speed)))
```

The output will look like this:

![Herunterladen](https://user-images.githubusercontent.com/41050948/147285718-ead89a56-0c7f-476f-a539-3ed9240614c3.png)


```console
Flight duration: 7.50 min

        <leg>
            <platformSettings x="478325.0" y="5473768.933982821" z="490" movePerSec_m="5" />
            <scannerSettings template="uls_template" trajectoryTimeInterval_s="0.05" />
        </leg>
        
        <leg>
            <platformSettings x="478218.933982822" y="5473875.0" z="490" movePerSec_m="5" />
            <scannerSettings template="uls_template" active="false" trajectoryTimeInterval_s="0.05" />
        </leg>
        
        <leg>
            <platformSettings x="478240.1471862576" y="5473896.213203436" z="490" movePerSec_m="5" />
            <scannerSettings template="uls_template" trajectoryTimeInterval_s="0.05" />
        </leg>
        
        <leg>
            <platformSettings x="478346.2132034356" y="5473790.147186257" z="490" movePerSec_m="5" />
            <scannerSettings template="uls_template" active="false" trajectoryTimeInterval_s="0.05" />
        </leg>
        
        <leg>
            <platformSettings x="478367.4264068712" y="5473811.360389693" z="490" movePerSec_m="5" />
            <scannerSettings template="uls_template" trajectoryTimeInterval_s="0.05" />
        </leg>
        
        <leg>
            <platformSettings x="478261.3603896932" y="5473917.4264068715" z="490" movePerSec_m="5" />
            <scannerSettings template="uls_template" active="false" trajectoryTimeInterval_s="0.05" />
        </leg>

        ...
```

Check out this [Jupyter Notebook](https://github.com/3dgeo-heidelberg/helios/blob/dev/example_notebooks/arboretum_notebook.ipynb) to see how the `flight_planner` may be used in a typical workflow.