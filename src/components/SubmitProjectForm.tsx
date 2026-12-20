"use client";

import { helpTypeLabels, helpTypes } from "@/lib/projects";

export function SubmitProjectForm() {

  return (
    <form onSubmit={(event) => event.preventDefault()} className="flex flex-col gap-4">
    <div className="flex flex-col gap-4">
      <label htmlFor="name" className="font-bold">
        Project Name
      </label>
      <input
        id="name"
        type="text"
        name="name"
        placeholder="Project Name"
        className="border p-2"
      />
      <label htmlFor="repoUrl" className="font-bold">
        Repository URL
      </label>
      <input
        id="repoUrl"
        type="url"
        name="repoUrl"
        placeholder="Repository URL"
        className="border p-2"
      />
      <label htmlFor="description" className="font-bold">
        Project Description
      </label>
      <textarea
        id="description"
        name="description"
        placeholder="Project Description"
        className="border p-2"
      />
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-bold">
          What kind of help do you need?
        </legend>
        {helpTypes.map((helpType) => (
          <label key={helpType} className="flex items-center gap-2">
            <input type="checkbox" name="helpTypes" value={helpType} />
            {helpTypeLabels[helpType]}
          </label>
        ))}
      </fieldset>
      <label htmlFor="topics" className="font-bold">
        Topics
      </label>
      <p id="topics-help" className="-mt-2 text-sm text-black/70">
        A few topics, separated by commas, for example: game, music, education.
      </p>
      <input
        id="topics"
        type="text"
        name="topics"
        aria-describedby="topics-help"
        className="border p-2"
      />
      <button type="submit" disabled aria-describedby="submission-status" className="bg-gray-200 text-gray-700 p-2 rounded w-50 cursor-not-allowed">
        Submit
      </button>
      <p id="submission-status" className="text-sm">Submissions open soon.</p>
    </div>
    </form>
  );
}
