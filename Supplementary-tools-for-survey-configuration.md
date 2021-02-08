# HowTo 1: Use flight_planner.py to generate a flight plan

The script is located at `extra\flight_planner.py`.

## 1 Import the script

```python
import flight_planner as fp
```

## 2 Define the parameters

```python
bbox = [-100, -100, 100, 100]
strip_spacing = 65
altitude = 1000
scannerSettings = "template1"
```

## 3 Generate waypoints

```python
# possible flight-patterns: x-parallel, y-parallel, cross-cross (default: x-parallel)
waypoints, center_point = fp.compute_flight_lines(bbox, strip_spacing, flight_pattern="x-parallel") 

# or to create a rotated flight plan, e.g. by 15 degrees:
waypoints, center_point = fp.compute_flight_lines(bbox, strip_spacing, rotate_deg=15)
```

## 4 Plot the flight plan (optional)

```python
plot = fp.plot_flight_plan(waypoints)
plot.show()
```

Output:


![Figure_1](https://user-images.githubusercontent.com/41050948/107242692-8c4e9e80-6a2c-11eb-937b-ff318bb3a4ce.png)

## 5 Export flight plan as string for XML survey file

```python
xml_string = pl.export_for_xml(waypoints, altitude, scannerSettings)
print(xml_string)
```

Output:
```
        <leg>
            <platformSettings x="71.35772573141105" y="-120.05967257343623" z="1000" />
            <scannerSettings template="template1" trajectoryTimeInterval_s="0.05" />
        </leg>

        <leg>
            <platformSettings x="-121.8274395264026" y="-68.29586355293209" z="1000" />
            <scannerSettings template="template1" active="false" trajectoryTimeInterval_s="0.05" />
        </leg>

        <leg>
            <platformSettings x="-105.00420159473875" y="-5.510684844142645" z="1000" />
            <scannerSettings template="template1" trajectoryTimeInterval_s="0.05" />
        </leg>

        <leg>
            <platformSettings x="88.1809636630749" y="-57.27449386464679" z="1000" />
            <scannerSettings template="template1" active="false" trajectoryTimeInterval_s="0.05" />
        </leg>

        <leg>
            <platformSettings x="105.00420159473875" y="5.510684844142645" z="1000" />
            <scannerSettings template="template1" trajectoryTimeInterval_s="0.05" />
        </leg>

        <leg>
            <platformSettings x="-88.1809636630749" y="57.27449386464679" z="1000" />
            <scannerSettings template="template1" active="false" trajectoryTimeInterval_s="0.05" />
        </leg>

        <leg>
            <platformSettings x="-71.35772573141105" y="120.05967257343623" z="1000" />
            <scannerSettings template="template1" trajectoryTimeInterval_s="0.05" />
        </leg>

        <leg>
            <platformSettings x="121.8274395264026" y="68.29586355293209" z="1000" />
            <scannerSettings template="template1" active="false" trajectoryTimeInterval_s="0.05" />
        </leg>
```