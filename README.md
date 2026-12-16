# Client Profile Builder

A web application for creating, managing, editing, and downloading professional client profiles using predefined document templates.

Built with **Next.js 16, React 19, TypeScript, Tailwind CSS 4, and Supabase**.

## Overview

Client Profile Builder is a web application for creating and managing professional client profiles using predefined templates.

Users can select a template, fill in the required information, save profiles, edit existing profiles, and download them as PDF documents.



It is built using Next.js, TypeScript, Tailwind CSS, and Supabase.


### Core Workflow

1. Open the application dashboard.
2. View previously created profiles.
3. Create a new profile.
4. Select a profile template.
5. Fill in the template-specific information.
6. Submit the form to save the profile.
7. Preview the generated profile.
8. Edit the profile when necessary.
9. Download the profile as a PDF.


## Features

### 1. Profile Management

- View all previously created profiles on the dashboard.
- Create new profiles.
- Edit or Delete existing profile.


### 2. Form Validation

Form validation is implemented using Zod and React Hook Form.

- Field-level validation.
- Required field validation.
- Minimum and maximum length restrictions.
- Input format validation.
- Template-specific validation schemas.

### 3. Profile Preview

Each profile is rendered using its corresponding template.

The application renders the selected template from the saved profile data (`template: "template-1" | "template-2"`) and displays the appropriate layout.

### 4. PDF Download

Users can download their profiles as PDF documents.

- PDF documents are generated on the server.
- Downloaded files use a meaningful filename based on the profile owner's name.

Example:

`john-doe-profile.pdf`

## Available Templates

### Template 1 – General Professional Profile

Template 1 provides a structured professional profile containing personal information, industry knowledge, experience, and technical skills.

![alt text](assets/image-2.png)

**Common Fields**

- Name
- Role
- Place

**Template-Specific Fields**

| Field | Data Type |
|---|---|
| Industry Knowledge | String array |
| Languages | String array |
| Current Role and Responsibilities | Text |
| Summary of Experience | String array |
| Technology Skills | String array |
| Summary | Text |

### Template 2 – Detailed Professional Experience Profile

Template 2 provides a more comprehensive professional profile, including career history, education, project experience, and technical strengths.

![alt text](assets/image-3.png) ![alt text](assets/image-7.png)


**Common Fields**

- Name
- Role
- Place

**Template-Specific Fields**

| Field | Data Type |
|---|---|
| Total Experience | Number |
| Email | String |
| Education | Array of objects |
| Languages | String array |
| Skill Summary | String array |
| Professional Subtitle | String |
| Professional Summary | Text |
| Recent Experience | Array of objects |
| Current Project Experience | Array of objects |
| Previous Work Experience | Array of objects |
| Core Technical Strengths | String array |

Template 2 supports structured nested information for education, professional experience, projects, technologies, and responsibilities.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Application framework and routing |
| TypeScript | Static typing |
| Tailwind CSS 4 | Styling and responsive layouts |
| Supabase | PostgreSQL database and REST API |
| React Hook Form | Form state management |
| Zod | Schema-based validation |
| @hookform/resolvers | Integration between React Hook Form and Zod |
| @react-pdf/renderer | Server-side PDF generation |
| Lucide React | Icons |

### Architectural Choices

**Next.js App Router**

The application uses the App Router for page routing, server components, client components, and API Route Handlers.

**Server Components**

Server Components are used where possible to retrieve data and render application content.

**Client Components**

Client Components are used for interactive functionality such as:

- Dynamic form handling.
- Form validation.
- Client-side navigation.

**Supabase REST API**

Database communication is centralized through a reusable server-side Supabase REST utility.

**React Hook Form + Zod**

React Hook Form manages form state, while Zod provides reusable and type-safe validation schemas.

## Application Architecture

The application follows a template-driven architecture.

### Template Selection Strategy

The application uses a discriminated union based on the `template` property.

```ts
type Profile =
  | Template1Profile
  | Template2Profile;
```

The selected template determines:

1. Which form fields are rendered.
2. Which validation schema is applied.
3. Which data structure is submitted.
4. Which profile layout is displayed.
5. Which PDF document is generated.

This approach maintains clear separation between template-specific implementations while allowing shared functionality to be reused.

## Project Structure

The following structure represents the main application modules.

```text
client_profile_builder/
│
├── public/
│
├── src/
│   │
│   ├── app/
│   │   │
│   │   ├── api/
│   │   │   └── profiles/
│   │   │       ├── route.ts
│   │   │       └── [id]/
│   │   │           ├── route.ts
│   │   │           └── pdf/
│   │   │               └── route.ts
│   │   │
│   │   ├── profiles/
│   │   │   │
│   │   │   ├── new/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   ├── [id]/
│   │   │   │   ├── page.tsx
│   │   │   │   └── edit/
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── components/
│   │   │   │   ├── profile-card.tsx
│   │   │   │   ├── profile-list.tsx
│   │   │   │   └── navigateBack.tsx
│   │   │   │
│   │   │   ├── forms/
│   │   │   │   ├── profile-form.tsx
│   │   │   │   ├── common-profile-fields.tsx
│   │   │   │   ├── template-1-form.tsx
│   │   │   │   ├── template-2-form.tsx
│   │   │   │   └── form-field.tsx
│   │   │   │
│   │   │   ├── templates/
│   │   │   │   ├── profile-template.tsx
│   │   │   │   ├── profile-template-1.tsx
│   │   │   │   └── profile-template-2.tsx
│   │   │   │
│   │   │   └── pdf/
│   │   │       ├── profile-pdf-document.tsx
│   │   │       ├── profile-pdf-template-1.tsx
│   │   │       └── profile-pdf-template-2.tsx
│   │   │
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   │
│   ├── lib/
│   │   ├── data-fetching-functions/
│   │   │   ├── fetchProfile.ts
│   │   │   └── fetchProfiles.ts
│   │   │
│   │   ├── supabase/
│   │   │   └── rest.ts
│   │   │
│   │   └── validations/
│   │       ├── profile-api.ts
│   │       └── templates/
│   │           ├── template-1.ts
│   │           └── template-2.ts
│   │
│   └── types/
│       └── profile.ts
│
├── next.config.ts
├── tsconfig.json
├── package.json
├── package-lock.json
└── README.md
```

### Important Directories

| Directory                          | Description                                                                   |
| ---------------------------------- | ----------------------------------------------------------------------------- |
| `src/app/profiles/forms/`          | Contains reusable form components and template-specific form implementations. |
| `src/app/profiles/templates/`      | Contains the profile layout components used to display saved profiles.        |
| `src/app/profiles/pdf/`            | Contains PDF document components and template-specific PDF layouts.           |
| `src/lib/validations/`             | Contains Zod schemas used for validating profile information.                 |
| `src/lib/supabase/`                | Contains the server-side Supabase REST API integration.                       |
| `src/lib/data-fetching-functions/` | Contains reusable functions for retrieving profile data.                      |
| `src/types/`                       | Contains TypeScript type definitions used throughout the application.         |

Contains shared TypeScript interfaces, template identifiers, and discriminated profile types.


## Environment Variables

| Variable  | Description |
|---|---|
| `SUPABASE_URL`  | Supabase project URL |
| `SUPABASE_SECRET_KEY` | Server-side Supabase API key |

These variables are accessed through the server-only Supabase utility.

The application intentionally keeps database credentials on the server.

## Profile data Examples

- **Template 1:** [View API example](https://client-profile-builder-one.vercel.app/api/profiles/c252b1fd-7515-4d81-b912-0e9b32c74c59)
- **Template 2:** [View API example](https://client-profile-builder-one.vercel.app/api/profiles/14f3a9ca-adaa-47e5-ae23-259bd56b12b2)


## Application Routes

| Route | Description |
|---|---|
| `/` | Home page displaying all profiles |
| `/profiles/new` | Create a new profile |
| `/profiles/[id]` | View an individual profile |
| `/profiles/[id]/edit` | Edit an existing profile |

### Home Page `/`

Displays all previously created profiles.

![alt text](assets/image.png)

Each profile card provides:

- Profile name.
- Professional role.
- Location.
- Selected template label.
- Last updated date.
- View action.
- Edit action.
- Delete action.

The page also provides a Create New Profile option.

### Create Profile – `/profiles/new`

Allows users to create a new profile.

![alt text](assets/image-1.png)

The user selects a template and fills in the corresponding form fields.

Template 1 is selected by default.

### View Profile – `/profiles/[id]`

Displays the profile using the HTML layout associated with its selected template.

![alt text](assets/image-4.png)

Available actions:

- Edit Profile.
- Download PDF.
- Navigate back to the dashboard.

### Edit Profile – `/profiles/[id]/edit`

Loads the existing profile and prepopulates the corresponding form.

![alt text](assets/image-5.png)

The selected template is disabled to prevent changing the structure of an existing profile.


## API Reference

The application uses Next.js Route Handlers to communicate with Supabase.

### Profiles API

Base endpoint:

```text
/api/profiles
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profiles` | Retrieve all profiles |
| POST | `/api/profiles` | Create a new profile |
| GET | `/api/profiles/[id]` | Retrieve a profile |
| PATCH | `/api/profiles/[id]` | Update a profile |
| DELETE | `/api/profiles/[id]` | Delete a profile |
| GET | `/api/profiles/[id]/pdf` | Generate and download profile PDF |

### Create Profile

**POST** `/api/profiles`

Accepts a profile object containing common fields, the selected template identifier, and its corresponding template-specific data.

The request is validated using the appropriate Zod schema before being inserted into Supabase.


### Retrieve Profiles

**GET** `/api/profiles` [View example](https://client-profile-builder-one.vercel.app/api/profiles)

Returns the profile information required by the dashboard.

### Retrieve Individual Profile

**GET** `/api/profiles/[id]` [View example](https://client-profile-builder-one.vercel.app/api/profiles/c252b1fd-7515-4d81-b912-0e9b32c74c59)


Returns a profile based on its unique identifier.

The profile ID is validated before the database request is executed.

### Update Profile

**PATCH** `/api/profiles/[id]`

Updates an existing profile.

The incoming data is validated before the database update operation.

### Delete Profile

**DELETE** `/api/profiles/[id]`

Deletes the specified profile.

The dashboard refreshes after a successful deletion.

### Download PDF

**GET** `/api/profiles/[id]/pdf`
[View example](https://client-profile-builder-one.vercel.app/api/profiles/c252b1fd-7515-4d81-b912-0e9b32c74c59/pdf)

Generates a PDF document using the corresponding template-specific PDF component.

### Profile Types

Each template has its own data interface.

```ts
export interface Template1Profile extends ProfileBase {
  template: "template-1";
  template_data: Template1Data;
}

export interface Template2Profile extends ProfileBase {
  template: "template-2";
  template_data: Template2Data;
}

export type Profile =
  | Template1Profile
  | Template2Profile;
```

### Template-Based Rendering

The application uses a central template renderer to determine which profile component should be displayed.

```tsx
switch (profile.template) {
  case "template-1":
    return <ProfileTemplate1 profile={profile} />;

  case "template-2":
    return <ProfileTemplate2 profile={profile} />;

  default:
    return null;
}
```


## Form Validation

Validation is implemented using Zod.

Location:

```text
src/lib/validations/
```

The validation layer contains:

- `profile-api.ts`
- `templates/template-1.ts`
- `templates/template-2.ts`

### Validation Strategy

Common fields have shared validation rules.

Template-specific fields have independent schemas.

The final API schema uses a discriminated union:

```ts
export const profileApiSchema = z.discriminatedUnion(
  "template",
  [
    template1ProfileApiSchema,
    template2ProfileApiSchema,
  ]
);
```

This ensures that the submitted `template_data` structure corresponds to the selected template.

### Client-Side Validation

React Hook Form manages the form state.

Zod schemas are integrated using `zodResolver`.

```tsx
const template1Form = useForm<Template1FormValues>({
        resolver: zodResolver(template1ProfileApiSchema),
        defaultValues:
            initialData?.template === "template-1"
                ? getTemplate1Defaults(initialData)
                : getTemplate1Defaults(),
        mode: "onBlur", 
    });

    const template2Form = useForm<Template2FormValues>({
        resolver: zodResolver(template2ProfileApiSchema),
        defaultValues:
            initialData?.template === "template-2"
                ? getTemplate2Defaults(initialData)
                : getTemplate2Defaults(),
        mode: "onBlur", 
    });
```

### Server-Side Validation

Client-side validation is not considered sufficient.

The API Route Handlers validate incoming request data independently before performing database operations.

This ensures that invalid payloads are rejected even when requests are submitted outside the application's UI.

## Caching and Revalidation

The application uses Next.js caching features to cache the profile list and revalidate it whenever a profile is created, updated, or deleted.

### 1. Enable Cache Components

In `next.config.ts`, caching is enabled using `cacheComponents`.

```ts
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
```

### 2. Cache Profile List Data

The `fetchProfiles` function uses the `"use cache"` directive to cache the profile list.

- `cacheLife("minutes")` configures the cache lifetime.
- `cacheTag("profiles")` assigns a tag to the cached data.
- The cached result can be reused across requests until it expires or is revalidated.

**File:** `src/lib/data-fetching-functions/fetchProfiles.ts`

```ts
import type { ProfileCardData } from "@/types/profile";
import { supabaseFetch } from "@/lib/supabase/rest";
import { cacheLife, cacheTag } from "next/cache";

export async function fetchProfiles(): Promise<ProfileCardData[]> {
    "use cache";

    cacheLife("minutes");
    cacheTag("profiles");

    const profiles = await supabaseFetch<ProfileCardData[]>(
        "profiles?select=id,name,role,place,template,updated_at&order=created_at.desc",
        { method: "GET" }
    );

    return profiles ?? [];
}
```

### 3. Revalidate Cached Data

Whenever a profile is created, updated, or deleted, the application calls `revalidateTag()` to invalidate the cached profile list.

```ts
import { revalidateTag } from "next/cache";

// Invalidate cached profile list data
revalidateTag("profiles", { expire: 0 });
```

This call is included in the following API handlers:

| API Handler | Operation |
|---|---|
| `POST /api/profiles` | Revalidates the cache after creating a profile. |
| `PATCH /api/profiles/[id]` | Revalidates the cache after updating a profile. |
| `DELETE /api/profiles/[id]` | Revalidates the cache after deleting a profile. |

### Caching Workflow

1. The profile list is requested.
2. `fetchProfiles()` checks the cache for existing data.
3. If cached data is available, it can be reused.
4. If the cache needs to be refreshed, the function fetches the latest profile data from Supabase.
5. When a profile is created, updated, or deleted, `revalidateTag("profiles", { expire: 0 })` invalidates the tagged cache.
6. The next request can retrieve updated profile data.


## PDF Generation

PDF generation is implemented using `@react-pdf/renderer`.

The implementation separates the PDF document structure from individual template layouts.

### PDF Architecture

```text
src/app/profiles/pdf/
│
├── profile-pdf-document.tsx
├── profile-pdf-template-1.tsx
└── profile-pdf-template-2.tsx
```

### How It Works

1. The user clicks Download PDF.
2. The browser requests `/api/profiles/[id]/pdf`.
3. The API retrieves the profile from Supabase.
4. The selected template is identified.
5. The corresponding PDF component is rendered.
6. `renderToBuffer()` generates the PDF document.
7. The generated file is returned as an attachment.



## Application Workflow

### Creating a Profile

```text
Home Page
    |
    v
Create New Profile
    |
    v
Select Template
    |
    +----------------------+
    |                      |
    v                      v
Template 1              Template 2
    |                      |
    v                      v
Template 1 Form         Template 2 Form
    |                      |
    +----------+-----------+
               |
               v
       Client Validation
               |
               v
         POST /api/profiles
               |
               v
        Server Validation
               |
               v
          Supabase DB
               |
               v
        Profile View Page
```

### Editing a Profile

```text
Home Page
    |
    v
Select Profile
    |
    v
Edit Profile
    |
    v
Fetch Existing Profile
    |
    v
Identify Existing Template
    |
    v
Load Corresponding Form
    |
    v
Populate Existing Values
    |
    v
Update Profile Information
    |
    v
PATCH /api/profiles/[id]
    |
    v
Server Validation
    |
    v
Update Supabase Record
    |
    v
Profile View Page
```



