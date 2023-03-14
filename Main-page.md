# Welcome to the HELIOS++ wiki!

![HELIOS_figure](https://user-images.githubusercontent.com/41050948/224975886-809a699c-7b6b-47b6-93a3-6bc7a3960589.png)

The Heidelberg LiDAR Operations Simulator ([HELIOS++](https://www.geog.uni-heidelberg.de/gis/helios.html)) is a highly flexible laser scanning simulation framework implemented in C++ and offers Python bindings via pyhelios. It is split up into a core component and multiple extension modules. Extensible Markup Language (XML) is used to define scanner, platform and scene models and to configure the behavior of modules. 

The first release was implemented as a Java library and is still available [here](https://github.com/GIScience/helios). It can be used for visualization and educational purposes, but is considered deprecated.

## How to cite
If you use `HELIOS++` in your research, please cite

> Winiwarter, L., Esmorís Pena, A., Weiser, H., Anders, K., Martínez Sanchez, J., Searle, M., Höfle, B. (2022): Virtual laser scanning with HELIOS++: A novel take on ray tracing-based simulation of topographic full-waveform 3D laser scanning. Remote Sensing of Environment, 269, doi:10.1016/j.rse.2021.112772

BibTeX Entry:

```bibtex
article{heliosPlusPlus,
title = {Virtual laser scanning with HELIOS++: A novel take on ray tracing-based simulation of topographic full-waveform 3D laser scanning},
journal = {Remote Sensing of Environment},
volume = {269},
year = {2022},
issn = {0034-4257},
doi = {https://doi.org/10.1016/j.rse.2021.112772},
url = {https://www.sciencedirect.com/science/article/pii/S0034425721004922},
author = {Lukas Winiwarter and Alberto Manuel {Esmorís Pena} and Hannah Weiser and Katharina Anders and Jorge {Martínez Sánchez} and Mark Searle and Bernhard Höfle}
} 
```

## Content

 [First steps](First-steps)

 [Survey](Survey)

 [Scene](Scene)

 [Platforms](Platforms)

 [Scanners](Scanners)

 [Fullwave](Fullwave)

 [Output](Output)

 [Error sources and randomness control](Error-sources-and-randomness-control)

 [Python bindings 🐍 Getting started](Python-bindings-🐍-Getting-started)

 [Python bindings 🐍 Details](Python-bindings-🐍-Details)

 [pyhelios 🐍 The util subpackage](pyhelios-🐍-The-util-subpackage)

 [Dealing with large scenes](Dealing-with-large-scenes)

 [Visualising the simulation](Visualising-the-simulation)

 [Tutorial videos](Tutorial-videos)

 [References](References)

 [Research using HELIOS or HELIOS++](Research-using-HELIOS)

 [Change log](Change-log)

 [Supplementary tools for scene generation](Supplementary-tools-for-scene-generation)
