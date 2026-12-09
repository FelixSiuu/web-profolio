import { unstable_rethrow } from 'next/navigation'
import type { ProjectDetailResponse, ProjectListResponse } from '@/features/projects/domain/project.types'
import { apiGet } from '@/services/api'

export const publicUsername = 'felix'

const username = publicUsername

const toFailVo = (message: string): FailVo => ({
  isSuccess: false,
  code: 'UPSTREAM_UNAVAILABLE',
  message,
  data: null
})

const safeGet = async <T>(url: string): Promise<BaseVo<T>> => {
  try {
    return await apiGet<T>(url)
  } catch (error) {
    unstable_rethrow(error)
    return toFailVo(`Failed to fetch ${url}`)
  }
}

export const aboutService = {
  getAboutMe: async (): Promise<BaseVo<About[]>> => {
    return safeGet<About[]>(`${username}/about`)
  }
}

export const workingExpService = {
  getWorkingExp: async (): Promise<BaseVo<WorkingExperience[]>> => {
    return safeGet<WorkingExperience[]>(`${username}/workingExperiences`)
  }
}

export const coreSkillsService = {
  getCoreSkills: async (): Promise<BaseVo<CoreSkill[]>> => {
    return safeGet<CoreSkill[]>(`${username}/coreSkills`)
  }
}

export const educationService = {
  getEducation: async (): Promise<BaseVo<Education[]>> => {
    return safeGet<Education[]>(`${username}/education`)
  }
}

export const contactService = {
  getContact: async (): Promise<BaseVo<Contact>> => {
    return safeGet<Contact>(`${username}/contact`)
  }
}

export const avatarService = {
  getAvatar: async (): Promise<BaseVo<AvatarVo>> => {
    return safeGet<AvatarVo>(`${username}/avatar`)
  }
}

export const projectsService = {
  getProjects: async (featured = false): Promise<BaseVo<ProjectListResponse[]>> => {
    return apiGet<ProjectListResponse[]>(`${username}/projects`, { featured })
  },

  getProjectDetail: async (slug: string): Promise<BaseVo<ProjectDetailResponse>> => {
    return apiGet<ProjectDetailResponse>(`${username}/projects/${encodeURIComponent(slug)}`)
  }
}
