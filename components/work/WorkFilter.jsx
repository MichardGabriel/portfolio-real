// import React
const selectOptions = [
  'Web Application',
  'Mobile Application',
  'UI/UX Design',
  'Administration System & Network',
  'Desktop Application',
];

export const WorkFilter = ({ setSelectProject }) =>{
  return (
     <select
      defaultValue=""
      onChange={(e) => setSelectProject(e.target.value)}
      className="px-4 py-2 text-sm text-black border rounded-lg sm:px-6 dark:border-secondary-dark sm:text-md dark:font-medium "
    >
      <option value="">Works</option>

      {selectOptions.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

export default WorkFilter;
