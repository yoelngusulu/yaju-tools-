# YAJU Tools

Online utilities for documents, GIS, fieldwork, and water-related calculations.

YAJU Tools brings practical browser-based workflows together for students, technicians, and professionals. Explore the live application at [yaju-tools.com](https://yaju-tools.com).

## Main areas

- **Documents:** PDF conversion and management workflows.
- **GIS and fieldwork:** Coordinate conversion, CRS/EPSG lookup, distance and area, bearing and azimuth.
- **Water:** Water storage and tank sizing estimates.
- **Hydrology:** Rainfall-related and hydrology modules may be present in the current codebase; verify their status and available features in the application before documenting them as released.

Availability and capabilities of each tool should be verified on the live site before use. Validate technical calculations against accepted reference procedures before relying on them for engineering decisions.

## Technology

The supplied `package.json` lists Next.js, React, TypeScript, Tailwind CSS, Supabase, Leaflet, Proj4, and document-processing libraries.

## Local development

Prerequisites: Node.js and npm compatible with the versions used by this repository. Check the requirements of the installed Next.js and Supabase dependencies.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

Scripts currently configured in `package.json` include:

```bash
npm run lint
npm run test:hydrology
npm run test:gis
npm run build
```

The `build` script runs selected hydrology and GIS tests and ESLint checks before `next build`. Do not infer that all source files are linted by the build script.

## Configuration and security

Refer to `.env.example` for the expected configuration keys, if available.

Keep `.env.local`, API tokens, service-role keys, secrets, and payment credentials out of Git.

Validate file uploads and user inputs; check authentication, authorization, and database access rules in server routes before release.

Test changes in a development branch before production deployment.

## Project notes

See the `docs/` directory for implementation notes, roadmap, UI guidance, and deployment information. Some documents may describe planned rather than released work.
