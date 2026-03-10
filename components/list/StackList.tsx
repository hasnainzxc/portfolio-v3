import { Stack, StackInfo } from 'config/stack';
import React, { useCallback } from 'react';
// Import only the most essential and confirmed technology icons
import {
  DiJavascript,
  DiPython,
  DiJava,
  DiHtml5,
  DiCss3,
  DiNodejs,
  DiReact,
  DiMongodb,
  DiDocker,
  DiAws,
  DiFirebase,
  DiGit,
  DiAndroid,
  DiApple,
} from 'react-icons/di';
import {
  SiTypescript,
  SiNextdotjs,
  SiExpress,
  SiFastapi,
  SiOpenai,
  SiGooglecloud,
  SiPytorch,
  SiKubernetes,
  SiTerraform,
  SiJest,
  SiPostman,
  SiVisualstudiocode,
  SiAndroidstudio,
  SiPycharm,
} from 'react-icons/si';

interface StackListProps {
  stack: Stack[];
}

// Map stack items to their corresponding icons
const stackIconMap: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  // Languages
  javascript: DiJavascript,
  typescript: SiTypescript,
  java: DiJava,
  python: DiPython,
  css: DiCss3,
  html: DiHtml5,

  // Web Development
  nodejs: DiNodejs,
  react: DiReact,
  express: SiExpress,
  mongodb: DiMongodb,
  nextjs: SiNextdotjs,
  fastapi: SiFastapi,

  // Mobile Development
  androidsdk: DiAndroid,
  iossdk: DiApple,

  // Cloud Services
  awslambda: DiAws,
  awscloudwatch: DiAws,
  awsdynamodb: DiAws,
  awss3: DiAws,
  firebase: DiFirebase,

  // Database
  nosql: DiMongodb,
  awsrds: DiAws,
  firebasenosql: DiFirebase,

  // Testing & CI/CD
  jest: SiJest,
  githubactions: DiGit,

  // Monitoring
  postman: SiPostman,
  awssynthetics: DiAws,

  // Programs/Tools
  docker: DiDocker,
  kubernetes: SiKubernetes,
  terraform: SiTerraform,
  vscode: SiVisualstudiocode,
  androidstudio: SiAndroidstudio,
  pycharm: SiPycharm,

  // AI/ML Technologies
  openai: SiOpenai,
  googleai: SiGooglecloud,
  gemini: SiGooglecloud,
  vertexai: SiGooglecloud,
  pytorch: SiPytorch,
};

function StackList(props: StackListProps): React.ReactElement {
  const { stack } = props;

  const renderList = useCallback((stackItem: Stack) => {
    const { value } = StackInfo[stackItem];

    // Get the appropriate icon component
    const stackName = Stack[stackItem];
    const IconComponent = stackIconMap[stackName.toLowerCase()] || null;

    return (
      <span
        className='mr-2 mb-2 flex items-center rounded-sm border border-gray-200 bg-white px-2 py-1 text-xs font-medium text-gray-700 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300'
        key={stackItem}
      >
        {IconComponent && <IconComponent className='mr-1 text-sm' />}
        {value}
      </span>
    );
  }, []);

  return (
    <div className='mb-2 flex flex-wrap'>
      {React.Children.toArray(stack.map(renderList))}
    </div>
  );
}

export default StackList;
