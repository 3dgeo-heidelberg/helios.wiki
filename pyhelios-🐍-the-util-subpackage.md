The `util` subpackage of pyhelios contains a number of utility scripts.

# a) The command line tools

# XML checker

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

# The archiver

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