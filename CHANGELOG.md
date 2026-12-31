# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- CI now runs on pull requests and pushes to `main` with Node 24, typecheck, tests, build, and a JSR publish dry run
- npm publishing uses trusted publishing with provenance and stages the package for maintainer approval instead of publishing live from CI
- Release tags must match `package.json`, `package-lock.json`, and `deno.json`, and each registry job fails if that version is already live there
- Root JSR exports now include `.ts` extensions so `jsr publish` can resolve modules

### Removed

- `release:*`, `version`, and `postversion` scripts that pushed directly to `main`

## [0.4.1] - 2026-12-31

### Fixed

- Ame-shikou now requires the Rain-man plus three other brights; Rain-man plus two other brights no longer scores the rainy yaku

## [0.4.0] - 2026-12-31

### Added

- Japanese card names matching hanafuda-art (`matsu-ni-tsuru`, etc.) alongside existing English ids
- Bidirectional lookups between English card ids and Japanese names
- Pure `checkTeyaku` helper for redeal checks on hands or the field
- Pure `checkTsukiFuda` helper that scores month cards when given the current month
- Configurable base points for hanami-zake and tsukimi-zake
- Subpath exports for `core`, `scoring`, and `koikoi` so consumers can import primitives without the game engine
- Unit tests for every yaku and its point values

### Changed

- Flower viewing and moon viewing now score 5 points by default (previously 3)
- Month-card yaku now require the four cards of the supplied current month
- Card objects include a `japaneseName` field
- Package is marked `sideEffects: false` for tree-shaking

### Fixed

- Sankou no longer scores when the Rain-man is present

## [0.3.0] - 2025-01-21

### Added

- Example web application demonstrating library usage
- Deno server implementation for running the example

### Changed

- **Breaking**: Split card selection into separate `selectHandCard` and `selectFieldCard` methods
- **Breaking**: Restructured `GameResult` type with specific selection data types
- Improved current player tracking with centralized state management
- Migrated test suite to Vitest for improved TypeScript support
- Converted all test files to TypeScript
- Simplified CI workflow to use single Node.js environment for testing
- Improved test determinism with explicit card indices and states

## [0.2.2] - 2025-01-20

### Fixed

- IIFE build configuration for proper CDN delivery
- Global namespace exposure for browser usage
- Bundle optimization for browser environments

## [0.2.1] - 2025-01-20

### Added

- Bun compatibility testing
- CI workflow for Bun environment
- Bun version specification in package.json

## [0.2.0] - 2025-01-20

Initial release of the Hanafuda JS library with core functionality for implementing Japanese card games, focusing on Koi-Koi.

### Added

#### Core Module

- Card type definitions and comprehensive 48-card data structure
- Collection-based card management with validation and filtering
- Deck creation with Fisher-Yates shuffle implementation
- Card matching logic and comparison functionality
- Immutable interfaces for deck and collection operations
- Serialization support for game state persistence

#### Scoring Module

- Complete yaku (役) scoring system for Koi-Koi
- Declarative pattern system for defining scoring combinations
- Configurable rule system with weather and seasonal effects
- Support for multiple scoring variants
- Hand yaku (Teyaku) validation and scoring
- Comprehensive scoring manager implementation

#### Game State Management

- Robust state serialization system
- Collection-based state storage
- Phase-based game flow management
- Card selection and matching validation
- Support for game state persistence
- Comprehensive validation checks for state integrity

#### Example Implementation

- Web-based example application
- Responsive game board layout
- Interactive card selection system
- Complete game flow implementation
- Visual feedback for game actions

### Technical Notes

- Built with TypeScript for type safety
- Compatible with both Node.js and Deno
- Comprehensive test coverage
- Detailed documentation for all modules
- Memory-efficient card index system

[0.2.2]: https://github.com/fudapop/hanafuda-js/releases/tag/v0.2.2
[0.2.1]: https://github.com/fudapop/hanafuda-js/releases/tag/v0.2.1
[0.2.0]: https://github.com/fudapop/hanafuda-js/releases/tag/v0.2.0
