import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddExperienceData {
  experience_insert: Experience_Key;
}

export interface AddExperienceVariables {
  title: string;
  organization: string;
  startDate: DateString;
}

export interface CreateUserAccountData {
  user_insert: User_Key;
}

export interface CreateUserAccountVariables {
  username: string;
  email: string;
  displayName: string;
}

export interface Experience_Key {
  id: UUIDString;
  __typename?: 'Experience_Key';
}

export interface GetMyProfileData {
  user?: {
    username: string;
    displayName: string;
    bio?: string | null;
  };
}

export interface Inquiry_Key {
  id: UUIDString;
  __typename?: 'Inquiry_Key';
}

export interface ListUserProjectsData {
  projects: ({
    title: string;
    description: string;
    demoUrl?: string | null;
  })[];
}

export interface ListUserProjectsVariables {
  userId: UUIDString;
}

export interface Project_Key {
  id: UUIDString;
  __typename?: 'Project_Key';
}

export interface Skill_Key {
  id: UUIDString;
  __typename?: 'Skill_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserAccountRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserAccountVariables): MutationRef<CreateUserAccountData, CreateUserAccountVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateUserAccountVariables): MutationRef<CreateUserAccountData, CreateUserAccountVariables>;
  operationName: string;
}
export const createUserAccountRef: CreateUserAccountRef;

export function createUserAccount(vars: CreateUserAccountVariables): MutationPromise<CreateUserAccountData, CreateUserAccountVariables>;
export function createUserAccount(dc: DataConnect, vars: CreateUserAccountVariables): MutationPromise<CreateUserAccountData, CreateUserAccountVariables>;

interface GetMyProfileRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMyProfileData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetMyProfileData, undefined>;
  operationName: string;
}
export const getMyProfileRef: GetMyProfileRef;

export function getMyProfile(options?: ExecuteQueryOptions): QueryPromise<GetMyProfileData, undefined>;
export function getMyProfile(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetMyProfileData, undefined>;

interface AddExperienceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddExperienceVariables): MutationRef<AddExperienceData, AddExperienceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddExperienceVariables): MutationRef<AddExperienceData, AddExperienceVariables>;
  operationName: string;
}
export const addExperienceRef: AddExperienceRef;

export function addExperience(vars: AddExperienceVariables): MutationPromise<AddExperienceData, AddExperienceVariables>;
export function addExperience(dc: DataConnect, vars: AddExperienceVariables): MutationPromise<AddExperienceData, AddExperienceVariables>;

interface ListUserProjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListUserProjectsVariables): QueryRef<ListUserProjectsData, ListUserProjectsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListUserProjectsVariables): QueryRef<ListUserProjectsData, ListUserProjectsVariables>;
  operationName: string;
}
export const listUserProjectsRef: ListUserProjectsRef;

export function listUserProjects(vars: ListUserProjectsVariables, options?: ExecuteQueryOptions): QueryPromise<ListUserProjectsData, ListUserProjectsVariables>;
export function listUserProjects(dc: DataConnect, vars: ListUserProjectsVariables, options?: ExecuteQueryOptions): QueryPromise<ListUserProjectsData, ListUserProjectsVariables>;

