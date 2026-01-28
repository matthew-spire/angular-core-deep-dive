
##  Angular Core Deep Dive (Video Course)

This repository contains the code of the [Angular Core Deep Dive](https://angular-university.io/course/angular-course).

This course repository is updated to Angular 21:

![Angular Core Deep Dive](https://d3vigmphadbn9b.cloudfront.net/course-images/large-images/angular-core-deep-dive-new-2.jpg)

# Installation pre-requisites

IMPORTANT: Please use Node 22 LTS (Long Term Support version). 

# Installing the Angular CLI

With the following command the angular-cli will be installed globally in your machine:

    npm install -g @angular/cli


# How To install this repository

We can install the master branch using the following commands:

    git clone https://github.com/angular-university/angular-course.git

This repository is made of several separate npm modules, that are installable separately. For example, to run the au-input module, we can do the following:

    cd angular-course
    npm install

Its also possible to install the modules as usual using npm:

    npm install

NPM 5 or above has the big advantage that if you use it you will be installing the exact same dependencies than I installed in my machine, so you wont run into issues caused by semantic versioning updates.

This should take a couple of minutes. If there are issues, please post the complete error message in the Questions section of the course.

# To Run the Development Backend Server

In order to be able to provide realistic examples, we will need in our playground a small REST API backend server. We can start the sample application backend with the following command:

    npm run server

This is a small Node REST API server.

# To run the Development UI Server

To run the frontend part of our code, we will use the Angular CLI:

    npm start

The application is visible at port 4200: [http://localhost:4200](http://localhost:4200)



# Important

This repository has multiple branches, have a look at the beginning of each section to see the name of the branch.

At certain points along the course, you will be asked to checkout other remote branches other than master. You can view all branches that you have available remotely using the following command:

    git branch -a

  The remote branches have their starting in origin, such as for example 1-navigation-and-containers.

We can checkout the remote branch and start tracking it with a local branch that has the same name, by using the following command:

      git checkout -b section-1 origin/1-navigation-and-containers

It's also possible to download a ZIP file for a given branch,  using the branch dropdown on this page on the top left, and then selecting the Clone or Download / Download as ZIP button.

# Building Our First Angular Component
- Create a custom component
  - Don't repeat HTML on the frontend &rarr; Create something that is reusable
  - Don't hardcode the data &rarr; Pass the data retrieved from the backend
  - Create a new component by running the following: `ng generate component name-of-component` &rarr; Note where it creates and stores the new files
  - Name of the HTML tag is the same as the selector string
  - Make the content of the component configurable

# Component Inputs and the @Input Decorator
- How can we use data instead of hardcoding the information &rarr; Need to make the data available to the template &rarr; The template consumes data that is available at the level of the (its) component (as a member variable)
- Understand how to access single pieces of data as well as the entire data object
  - `<!-- <course-card [title]="coreCourse.description" [image]="coreCourse.iconUrl" [longDescription]="coreCourse.longDescription"></course-card> -->`
    - Each `<course-card></course-card>` component has its own data scope
    - Instance of the `<course-card></course-card>` component for each of the courses
  - Use of property binding syntax, i.e. `[]`
  - Loop using `*ngFor` w/ and w/o `keyvalue`
    ```
    <!-- Deprecated *ngFor Preferred Method -->
    <div *ngFor="let course of courses">
      <course-card [title]="course.description" [image]="course.iconUrl" [longDescription]="course.longDescription"></course-card>
    </div>
    ```
    ```
    <div *ngFor="let course of courses | keyvalue">
      <course-card [title]="course.value.description" [image]="course.value.iconUrl" [longDescription]="course.value.longDescription"></course-card>
    </div>
    ```
  - How to implement `@for` syntax Angular
    ```
    @for (course of courses; track course.id) {
      <course-card [title]="course.description" [image]="course.iconUrl" [longDescription]="course.longDescription"></course-card>
    }
    ```
- Think of the `<app-root></app-root>` as the parent component, while the `<course-card></course-card>` is the child component
  - Need to understand how data flows between the two
  - `@Input()` and `@Output` give a child component a way to communicate with its parent component
    - `@Input()` lets a parent component update data in the child component
    - `@Output()` lets the child send data to a parent component
    - What about signal-based inputs?
    - [Docs](https://v17.angular.io/guide/inputs-outputs)
  - Image URL is different
- Pass as an input to the `<course-card></course-card>` component the complete COURSES object in one go w/ all its properties
  - Use a type definition, which can be found as `course.ts` in the `src/app/model` folder
    - Defines an interface `Course` type &rarr; Practical way of defining custom JavaScript object types in a typesafe way
  - How does this change things, both in the child template and the parent template?
- Addition of `{ required: true }` to the `<course-card></course-card>` component
  - What does this do?

# Angular Component @Output - Custom Events and Event Emitters
- How can we make the child component emit custom events that can be handled at the level of the parent component?
- Child Component (aka `<course-card></course-card>`)
  - Add a button
  - Add a click handler to the button
    - Added as a standard browser event listener and works just like a standard browser event &rarr; Click event will bubble outside of the child component &rarr; Think of it as the child getting affected, so the parent gets affected as well
- Can create custom events and not just standard browser event (like `(click)`)
  - Need to emit the custom event from the child component &rarr; Need a custom event emitter
  - Can define what type of values are getting emitted using the `<>` syntax and passing in the type definition
  - Pass data from the child component to the parent component &rarr; Use `@Output()` and emit the custom value from the child component when the `(click)` event occurs (on the button) via the function handling the `(click)` event
  - The data gets emitted from the child component and handled in the parent component &rarr; The parent component must pass the data from the template to the component using the special `$event` variable
  - [Custom events with outputs](https://angular.dev/guide/components/outputs)
- Browser events and custom events are similar in structure and functionality, but custom events do not bubble up the component hierarchy, whereas browser events do
- Use of string parameter to change the name of the custom event emitter in the `@Output()` decorator

# Angular Control Flow Syntax - @if, @for, @switch
- Control flow primitives
  - @if - Used to conditionally show or hide elements on a page
  - @for - Looping through an array and avoiding duplicate code
  - @switch
- New syntax introduced in the Angular 17 release
  - Advantages:
    - Can use directly on templates without having to import them on standalone components
    - Safer than previous directives
- Old syntax
  - *ngIf
  - *ngFor
  - *ngSwitch
- Angular CLI can help you migrate

# The Angular @for Syntax
- Create a list in the component
- Iterate through the list in the template using `@for`
- Angular has self-closing tags, so no need to repeat the name of a component (e.g., can just do `<course-card />`)
- Need the track expression so that whenever the list changes it can update the page (template) in an optimal way (e.g., by appending the new course to the end of the list vice re-rendering the whole list)
  - Need to provide something (e.g., an id) that uniquely identifies each element of the list

# Angular @for @empty, $index and other extra options
- Use of `@empty` to display something should the list that you are looping through (using `@for`) be empty
- Array spread syntax `courses = [...COURSES]`
- `$index` gives us the index of each element in the array
  - Special variable that contains the index of the element currently being iterated
  - Zero-based
- `$count` contains the number of elements in the iterable
- `@for` works for anything that can be iterated over (i.e., any JavaScript iterable)
- `$first` and `$last`
  - `$first` allows us to identify the first element of the array
  - `$last` identifies the last element in the array
  - Useful if we want to style the first and last element of an array differently
    - `[class.is-first]="first"` &rarr; `class.is-first` adds an `is-first` class to the class list associated to the outer element in the DOM
- `$even` and `$odd`
  - Assigned based on whether the index is an even or odd number
  - Useful for styling even and odd elements differently
- Can use `$index`, `$first`, `$last`, etc. directly in the code instead of defining the variable

# Understanding Angular @for tracking functions
- Tracking function (i.e., `track course.id`) was not present in the previous looping functionality (i.e., `*ngFor`)
- What is the tracking function all about and why is it mandatory?
- Helps Angular, and specifically the implementation of the `@for` template syntax, to optimize the way in which the DOM gets rendered
- Process
  - At any moment your data (i.e., the list) might change and Angular will have the previous list that was rendered to the DOM &rarr; Angular will receive a new version of the list that it needs to use to update the page
  - Angular creates a diff, basically a difference list between the previous version and the new version &rarr; From the diff, Angular determines which parts of the page need to be updated, and updates only the parts that need to be updated (and everything else should remain unchanged)
    - Angular can only really do this if it can uniquely identify each element
    - Having to re-render the entire list could be noticeable with a large amount of data &rarr; Performance issues that might be hard to diagnose &rarr; Don't need to worry about because the tracking function is mandatory
- Syntax
  - Simplified, e.g., `track course.id` &rarr; We didn't actually have to write a function
    - Preferable and more readable
  - We might have to combine several properties of an object to come up with a unique identifier &rarr; Write our own tracking function at the level of the component
    - Member function of the component
- Writing a Tracking Function
  - First argument is going to be the index of the element
  - Second argument is going to be an element of the array for which we are writing the tracking function for
  - Tracking function should return a unique identifier for the object
  - Reference the tracking function in the `@for` syntax
- What if there is no unique property in the object being looped over?
  - Can always, as a last resort, use `track $index` (i.e., track by index) &rarr; Tracking by the position of the element in the list
    - Not as efficient for Angular as having something to uniquely identify each item in the list

# What's Next - The ngFor Directive
- `*ngFor` syntax is the predecessor of the `@for` syntax
- `@for` replaces `*ngFor`, but you need to know how to loop through data using both options
- Likely going to find a mix of both usages for the foreseeable future, so need to know both
- Compare and go over the benefits of `@for` over `*ngFor`

# The Angular ngFor Core Directive
- Lots of repetition in the code
- Loop through a list of courses and apply only one `<course-card />` tag  in the template
  - Data is already available in an array
- Would also simplify the component
  - Declare a variable `courses` that contains all the courses &rarr; `courses = COURSES`
- Use Angular `*ngFor` structural directive to loop through the list of courses
  - The `*` is a shorthand syntax for structural directives
  - Looping expression is identical to plain JavaScript &rarr; Same expression we would use when looping through an expression in TypeScript
  - Directive that allows us to generate new components by looping through a data array that is available at the level of our component
- A structural directive allows us to change the structure of the page based on a JavaScript expression
- `*ngFor` comes with additional, auxiliary, features
  - `index` &rarr; `index as i` &rarr; Index of the current element being looped (iterated)
  - Useful for styling
    - `first` &rarr; `first as isFirst` &rarr; Only true if the element is the first element in the list
    - `last` &rarr; `last as isLast` &rarr; Only true if the element is the last element in the list
    - `even` &rarr; `even as isEven` &rarr; Only true if the element has an even index
    - `odd` &rarr; `odd as isOdd` &rarr; Only true if the element has an odd index
- `[]` is the Angular input property syntax

# Comparison between @for and ngFor
- New Angular Template Syntax
  - Less verbose, more intuitive
  - The `@for` now forces developers to use a tracking function, so performance-wise it's safer
  - The `@for` syntax is automatically included in templates, no explicit imports are needed
  - Migration available
- How to migrate to the new control flow syntax
  - Run the following command to upgrade your projects: `ng generate @angular/core:control-flow`
  - Should work for the vast majority of the code, but may need to manually migrate some code
- Other
  - `*ngFor` is a directive on a tag &rarr; Sometimes requires you to add superfluous structure to the page to house the `*ngFor` directive &rarr; Fixed by using `@for`
  - `@empty` when used with `@for` makes it easier to provide alternative content when a collection is empty and again reduces the need for superfluous structural tags that would be required to implement this functionality using the older directive style
    - Namely, adding structural tags to house `*ngIf` tags to test if a collection is empty

# @if Section Introduction
- Used for conditional rendering
- Will also cover the predecessor `*ngIf`
- Use `@if` in new projects but be prepared to encounter `*ngIf` in older projects
- Comparison between the two

# The Angular @if else syntax
- `@if` template syntax is used for conditional rendering in Angular templates
- Conditional rendering
  - Renders a component or part of component based on a logical expression &rarr; For example, not displaying an image if the image URL is broken or empty
- `@if` works similar to a plan `if` in JavaScript &rarr; The syntax is almost identical
  - The expression doesn't have to be a boolean &rarr; The truthiness of the expression is going to be evaluated just like in JavaScript (e.g., if it's an object it will be considered true)
- `@else` used to provide a failsafe or fallback option should the `@if` block not execute
- `@if` `@else if` `@else` also supported

# What's Next - The ngIf Directive
- `*ngIf` structural directive
- Also going to learn about the Elvis Operator
- Comparison between `@if` and `*ngIf`
  - Weight the pros and cons

# Angular ngIf Directive and the Elvis Operator
- `*ngIf` structural directive &rarr; Useful for conditionally displaying or hiding from the user certain parts of the page
- Example:
  - Instead of displaying a broken image, we would hide the image tag completely and replace it with something &rarr; Depends on the presence of the `iconUrl` property
- `*ngIf`
  - If the expression passed evaluates to true, then the element to which we are applying `*ngIf` to will still be displayed (and vice versa if the expression passed evaluates to false)
  - If the expression evaluates to false, then the content is completely removed from the DOM (from the page itself)
  - Pass any JavaScript expression and `*ngIf` will determine the truthiness of the expression
    - Can also pass in function calls &rarr; Function needs to be defined at the level of the component
- `?.` Elvis Operator
  - Can be applied when trying to access properties of an object that may not exist
  - Safety feature
  - Avoid using in multiple places by utilizing `*ngIf` in a targeted manner &rarr; Highest level necessary
- `else`
  - Must include a reference to a template block, e.g. `<ng-template #noImage></ng-template>`

# Comparison between `@if` vs `*ngIf`
- Less verbose, more intuitive &rarr; Reads just like plain JavaScript
- No need for imports
- Supports else if and else conditions
  - else if not supported by `*ngIf`
- Migration available

# Angular ngClass Core Directive - Learn All Features
- Component styling and introduction of `ngClass` core directive
- Many of our existing styles are coming from the global styles.css file in the src/assets folder
- Can add styles locally at the level of the component
- Conditional styles &rarr; Styles added to sections of the page depending on the content of the data
  - E.g., a class (aka a state class) based on the level of the course &rarr; Do this at the level of the component
  - Use `[ngClass]`
- `[ngClass]`
  - Core directive that comes bundled with Angular
  - Really only meant for conditional styles
  - Pass an argument that will turn on or off certain CSS classes
  - Expression passed to `[ngClass]` can take several forms
    - String (e.g., `[ngClass]="'beginner'"`) &rarr; Can add multiple classes separated by a space, but not recommended for styles that are constant
    - Array (e.g., `[ngClass]="['beginner', 'intermediate']"`)
    - Configuration object whose properties are the names of the CSS classes we want to apply and whose values are true or false (e.g., `[ngClass]="{'beginner': true}"`)
      - Don't need to hardcode the object at the level of the template &rarr; Can call a function that returns an object &rarr; Know how to do this for the object, the array, and the string
- Use whenever we want to add or remove a style to our template depending on the content of the data
  - Not meant to replace the CSS class property
  - Should be used sparingly &rarr; A few styles per component
  - Not for constant styles and always associated with an HTML element &rarr; These styles should be added in the CSS class property
- Need for import in the component

# Angular ngStyle Core Directive - When to use it and Why
- `ngStyle` core directive
- Add CSS styles directly
  - Most of the time we'll be able to style our components using plain CSS classes and nothing else, but there are occasions where we would like to apply a style directly to a component
- Without using `ngStyle`
  - Input template syntax `[style.text_decoration]="'underline'"` (`style` is a DOM property and is not Angular specific)
  - If applying multiple styles, then we would need the input template syntax for each style, which would get messy
- Multiple styles &rarr; Use `ngStyle`
  - E.g., `[ngStyle]="{'text-decoration': 'underline'}"`
  - Takes in a configuration object whose properties are the styles we want to modify and whose values are the value of the property itself
  - Can pass in an expression instead (i.e., a function call) &rarr; The expression returns a configuration object
    - Makes it easy to turn off and on styles, programmatically, at the level of the template as we have access to the `course` input object
  - Avoid having styles that don't change (i.e., constant styles) &rarr; Only define styles for properties that are dynamic and depend on the content of the data
  - Understand what you're impacting: the entire component vs. one part of the component
- Lot of options for styling our components
  - Most of the time we want to use plain CSS classes
  - Should use `ngClass` more frequently than `ngStyle`, but both should be used sparingly
  - `ngClass` is meant for conditionally adding or removing (CSS) classes depending on the content of our data &rarr; Usually only used for CSS state classes that indicate the presence of a given state in our component
  - `ngStyle` &rarr; Sometimes there are certain CSS properties that we want to populate depending on the data (e.g., the background image property) &rarr; Want to set a particular CSS property with data dependent content, we would use `ngStyle`
- Need for import in the component
- Performance issues calling functions from within Angular templates?

| Strategy | Behavior | Performance Impact |
| :--- | :--- | :--- |
| **Default + Function Call** | Function runs every time any event happens in the app. | **Bad** (Slow, high CPU usage) |
| **OnPush + Function Call** | Function runs only when inputs change or events trigger. | **Acceptable** (For simple logic) |
| **Pipes/Pre-calculation** | Re-calculates only when input reference changes. | **Best** (Optimal) |

# @switch Section Introduction
- Presenting the `@switch` conditional rendering syntax
- `@switch` is for Angular templates what the switch case statement is for plain JavaScript or TypeScript &rarr; Used for conditional rendering and you can divide the multiple options into different case blocks
- `@switch` first, then `*ngSwitch`
- New `@switch` is better, easier to reason about, and looks a lot more like Javascript. Also, the new `@switch` does not need to be imported
- Easy to migrate

# The @switch syntax in action
- `@switch` conditional rendering (syntax) in Angular
- Example:
  - We have some data (e.g., a list of courses) that is getting displayed using a component
  - The data has a property and we want to use that property (or the value of the property) to conditionally display something in the component
- Understand the construction of the `@switch` block to include the use of `@case` and `@default`
  - Understand how it works
- No need to import &rarr; Automatically available everywhere in your Angular templates

# Angular ngSwitch Core Directive In Detail
- Conditionally add or remove elements from a page when the choice isn't binary (where we would use `*ngIf`) &rarr; Use `[ngSwitch]`, `*ngSwitchCase`, and `*ngSwitchDefault`
- Understand the syntax
  - [What is `ngSwitch` in Angular?](https://medium.com/@saranipeiris17/what-is-ngswitch-in-angular-4e1cbba20fb0)

# Angular ng-container Core Directive - When to use it?
- We have used several Angular structural directives (e.g., `*ngIf`, `ngSwitch`, etc.) and we have had clear parent elements that we can use to apply these directives &rarr; This will not always be the case
- Example: We may be in a situation where our component does not have a top level or parent element (e.g., we may not have something like the top element `class="course-card"`) to which we can apply a desired structural directive
- Don't add unnecessary div's or wrappers just to apply a structural directive &rarr; Use `ng-container`
- `ng-container`
  - Available via Angular Core
  - Wrapping container element to which we can apply a structural directive
  - Use as a template hook to apply the structural directives
  - Does not create extra DOM elements and keeps the page more lightweight

# Angular Built-In Pipes - Complete Catalog
- Pipes
  - A template mechanism that we can use to transform data and display it in another form to the user
  - Essentially a function that takes an input, transforms the data, and outputs the data in another format
  - Function &rarr; Use the default or provide arguments to further modify the output
    - Multiple arguments &rarr; Separate with a `:`
  - E.g., `date`, `uppercase`, `lowercase`, `titlecase`, `number`, `currency`, `percent` etc. &rarr; Format dates, strings, numbers, etc. using pipes
    - Built-in pipes for handling collections of data &rarr; `slice: 0:2` pipe that allows us to slice an array, `json` pipe is useful for debugging for confirming the presence of data, `keyvalue` for iterating through the properties of an object, etc.
  - Examples: [Pipes in Angular - Medium](https://medium.com/@aqeelabbas3972/pipes-in-angular-6a871589299d) and [Pipes in Angular - GeeksforGeeks](https://www.geeksforgeeks.org/angular-js/pipes-in-angular/)

# Angular @defer - Section Introduction
- Angular `@defer` Partial Template Loading syntax
  - What is deferred loading?
  - Explain it's a performance optimization
  - Give examples
  - Why introduce `@defer` at this point in the course?
- Structure of this section
  - 2 levels of control
    - When the bundle gets loaded
    - When the `@defer` block gets applied to the page
  - Basic `@defer` blocks: `@placeholder`, `@loading`, `@error`
  - Built-in triggers
  - Custom triggers

- `@defer` syntax is used for partial template loading
- Performance optimization &rarr; Not 100% necessary to build an Angular application
  - Only meant to be used when your application starts showing some performance problems (e.g., pages start to become slow, pages take a long time to load, etc.) &rarr; Can be applied preventively so the application does not reach a bad state
- Better to introduce when building the foundations of an application vice when an application is already almost complete
- Example
  - Imagine a heavyweight component that takes a lot of dependencies
  - Section of a page needing a JavaScript chart library or a PDF generation library &rarr; Needs a heavyweight third-party dependency in order to work properly
  - Section is not always visible to the user &rarr; User will need to click on a button to open a dialogue to see it or will have to click a print button in order to use it
  - Rarely used functionality
  - Not always visible and rarely used &rarr; Why would we unnecessarily load that code and take up computing resources? We should only load the JavaScript code we need in order to execute the tasks that the user is doing and nothing more
    - The more unnecessary code we load and add to our main application bundle, the slower the whole application is going to feel
  - Split up code and extract pieces of functionality that are rarely used into their own JavaScript bundle &rarr; The JavaScript payload of our application reduces, which means our application will load faster and will also feel faster when being used
  - Use `@defer`
- `@defer` allows us to control exactly when and if a given section of a page is loaded from the server and even displayed to the user
  - Supports a wide variety of advanced use cases
    - Load bundle on hover &rarr; Bundle gets loaded in the background &rarr; Code is only displayed/used if the user clicks on a button
    - Content below the fold; the fold is the visible part of the view port that is visible when the application is initially loaded &rarr; Don't load what's below the fold or load it in the background, but only add the content to the page when the user starts scrolling
  - Allows us to separate parts of our template into separate JavaScript bundles that get loaded separately
  - Two levels of control:
    - First &rarr; When the code gets loaded
      - Can control when the bundle is prefetched in the background
      - Can control if the bundle is prefetched at all &rarr; If the trigger condition never occurs at all, the code will never be loaded, not even in the background
    - Second &rarr; When the code gets applied to the template and shown to the user
      - Define when the section, that was preloaded in the background, will be applied to the page and displayed to the user
  - Built-in triggers &rarr; E.g., loading a bundle if the user clicks a button
- [Deferrable Views](https://v17.angular.io/guide/defer)

# Revisit `@defer` after completing the stand-alone component lessons
- Start [here](https://angular-university.io/lesson/angular-defer-demo)

# Angular View Child Decorator - How Does it Work?
- Template querying with `@ViewChild` and `@ViewChildren`
  - Decorators that we have available to perform queries in our component's template
- Code the interaction between our components or the different elements of the template by using template references and accessing the element directly in the template
  - Usually not sufficient to add template references and code logic into the template
- Component needs a programmatic reference to some of the elements of the template
  - E.g., the `<course-card>` component needs a reference to the image or the button directly at the level of the component and not just the template
  - Perform a template query for obtaining a reference to an element template and access it at the level of the component class &rarr; Use `@ViewChild` and `@ViewChildren`
- Example
  - Imagine we have a single instance of the `<course-card>` component in our application template
  - How can the component get a reference to the instance of `<course-card>`? &rarr; Using @ViewChild() decorator
  - Demonstrate with `onCourseSelected()`
  - ```
    <course-card
      (courseSelected)="onCourseSelected()"
      [course]="courses[0]"
      index=""
    >
    </course-card>
    ```
  - ```
    @ViewChild(CourseCardComponent)
    card: CourseCardComponent;

    onCourseSelected() {
      console.log(this.card);
    }
    ```
  - If we have multiple instances of the same component, only the first instance (matching element) will be captured by `@ViewChild()` &rarr; Program will not throw an error if there are multiple matches for the query
- Commonly needed and will be used when building Angular components

# View Child - Learn the multiple View Query Configuration Options
- `@ViewChild()`
  - Decorator used to query the template
  - Base functionality: Querying a component based on the component class
  - Decorator provides several other types of alternative queries
  - Gives different behavior depending on if we are querying plain DOM elements (e.g., the container div) or if we are querying a component
    - Querying the component will give a reference back to the component itself
    - Querying the plain DOM element will give a reference back to the HTML element
  - Get a programmatic reference to just about anything that is part of our template, either a native DOM element or a component
- Queries    
  - Query based off a template reference (i.e., #templateReference)
    - Useful for when we have multiple cards (elements) on the screen and we want to query them separately based on their template name
    - Inject a plain HTML element (vs. a component)
      - `ElementRef` &rarr; Type from Angular Core that will allow us to handle plain, native DOM elements
        - Object and has a property called `nativeElement` that corresponds to the attached element
- Each component corresponds to a custom DOM element and has an existing HTML tag
  - Get a reference to the HTML element and not its component &rarr; Need to provide the `@ViewChild()` decorator with an option object that queries the element `{read: ElementRef}`
- [Use of `@ViewChild()` Decorator Example](https://blog.angular-university.io/angular-viewchild/)

# The AfterViewInit Lifecycle Hook - How deep can we query with View Child?

# Other Courses
# Modern Angular With Signals

If you are looking for the [Modern Angular With Signals Course](https://angular-university.io/course/angular-signals-course), the repo with the full code can be found here:

![Modern Angular With Signals Course](https://d3vigmphadbn9b.cloudfront.net/course-images/large-images/angular-signals-course.jpg)


# RxJs In Practice Course

If you are looking for the [RxJs In Practice Course](https://angular-university.io/course/rxjs-course), the repo with the full code can be found here:

![RxJs In Practice Course](https://s3-us-west-1.amazonaws.com/angular-university/course-images/rxjs-in-practice-course.png)


# NgRx In Depth Course

If you are looking for the [NgRx In Depth Course](https://angular-university.io/course/angular-ngrx-course), the repo with the full code can be found here:

![NgRx In Depth Course](https://s3-us-west-1.amazonaws.com/angular-university/course-images/angular-ngrx-course.png)



# Angular PWA Course

If you are looking for the [Angular PWA Course](https://angular-university.io/course/angular-pwa-course), the repo with the full code can be found here:

![Angular PWA Course - Build the future of the Web Today](https://s3-us-west-1.amazonaws.com/angular-university/course-images/angular-pwa-course.png)

# Angular Security Masterclass

If you are looking for the [Angular Security Masterclass](https://angular-university.io/course/angular-security-course), the repo with the full code can be found here:

[Angular Security Masterclass](https://github.com/angular-university/angular-security-course).

![Angular Security Masterclass](https://s3-us-west-1.amazonaws.com/angular-university/course-images/security-cover-small-v2.png)

# Angular Advanced Library Laboratory Course

If you are looking for the Angular Advanced Course, the repo with the full code can be found here:

[Angular Advanced Library Laboratory Course: Build Your Own Library](https://angular-university.io/course/angular-advanced-course).

![Angular Advanced Library Laboratory Course: Build Your Own Library](https://angular-academy.s3.amazonaws.com/thumbnails/advanced_angular-small-v3.png)


## RxJs and Reactive Patterns Angular Architecture Course

If you are looking for the RxJs and Reactive Patterns Angular Architecture Course code, the repo with the full code can be found here:

[RxJs and Reactive Patterns Angular Architecture Course](https://angular-university.io/course/reactive-angular-architecture-course)

![RxJs and Reactive Patterns Angular Architecture Course](https://s3-us-west-1.amazonaws.com/angular-academy/blog/images/rxjs-reactive-patterns-small.png)



## Angular Ngrx Reactive Extensions Architecture Course

If you are looking for the Angular Ngrx Reactive Extensions Architecture Course code, the repo with the full code can be found here:

[Angular Ngrx Reactive Extensions Architecture Course](https://angular-university.io/course/angular2-ngrx)

[Github repo for this course](https://github.com/angular-university/ngrx-course)

![Angular Ngrx Course](https://angular-academy.s3.amazonaws.com/thumbnails/ngrx-angular.png)



## Angular 2 and Firebase - Build a Web Application Course

If you are looking for the Angular 2 and Firebase - Build a Web Application Course code, the repo with the full code can be found here:

[Angular 2 and Firebase - Build a Web Application](https://angular-university.io/course/build-an-application-with-angular2)

[Github repo for this course](https://github.com/angular-university/angular-firebase-app)

![Angular firebase course](https://angular-academy.s3.amazonaws.com/thumbnails/angular_app-firebase-small.jpg)


## Complete Typescript 2 Course - Build A REST API

If you are looking for the Complete Typescript 2 Course - Build a REST API, the repo with the full code can be found here:

[https://angular-university.io/course/typescript-2-tutorial](https://github.com/angular-university/complete-typescript-course)

[Github repo for this course](https://github.com/angular-university/complete-typescript-course)

![Complete Typescript Course](https://angular-academy.s3.amazonaws.com/thumbnails/typescript-2-small.png)

