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
waypoints, center_point = fp.compute_flight_lines(bbox, strip_spacing)
### to create a rotated flight plan, e.g. by 15 degrees:
waypoints, center_point = fp.compute_flight_lines(bbox, strip_spacing, rotate_deg=15)
```

## 4 Plot the flight plan (optional)

```python
plot = fp.plot_flight_plan(waypoints)
plot.show()
```

## 5 Export flight plan as string for XML survey file

```python
xml_string = pl.export_for_xml(waypoints, altitude, scannerSettings)
print(xml_string)
```

Output:
```

```