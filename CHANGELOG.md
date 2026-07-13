# Changelog

All notable changes to this project documented here.

Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed

- Nested the category rail inside the product feed's virtualized scroll
  track as a sticky first row, instead of rendering it as a sibling above
  the feed. Grid row offsets now account for the rail's height, and
  category-selection state moved from `App` into `ProductFeed`.
