The `util` subpackage of pyhelios contains a number of utility scripts.

# a) Command line tools

## XML checker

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

The output would look like this:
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

Check out this [Jupyter Notebook](https://github.com/3dgeo-heidelberg/helios/blob/dev/example_notebooks/arboretum_notebook.ipynb) to see the functions in action.