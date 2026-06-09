import type { INodeProperties } from 'n8n-workflow';

export const deviceManagementActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					]
				}
			},
			"options": [
				{
					"name": "Device Management Device Compliance Policies Device Compliance Policy Assign",
					"value": "Device Management Device Compliance Policies Device Compliance Policy Assign",
					"action": "Invoke action assign",
					"description": "Invoke action assign",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/deviceCompliancePolicies/{{$parameter[\"deviceCompliancePolicy-id\"]}}/microsoft.graph.assign"
						}
					}
				},
				{
					"name": "Device Management Device Compliance Policies Device Compliance Policy Schedule Actions For Rules",
					"value": "Device Management Device Compliance Policies Device Compliance Policy Schedule Actions For Rules",
					"action": "Invoke action scheduleActionsForRules",
					"description": "Invoke action scheduleActionsForRules",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/deviceCompliancePolicies/{{$parameter[\"deviceCompliancePolicy-id\"]}}/microsoft.graph.scheduleActionsForRules"
						}
					}
				},
				{
					"name": "Device Management Device Configurations Device Configuration Assign",
					"value": "Device Management Device Configurations Device Configuration Assign",
					"action": "Invoke action assign",
					"description": "Invoke action assign",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/deviceConfigurations/{{$parameter[\"deviceConfiguration-id\"]}}/microsoft.graph.assign"
						}
					}
				},
				{
					"name": "Device Management Device Enrollment Configurations Device Enrollment Configuration Assign",
					"value": "Device Management Device Enrollment Configurations Device Enrollment Configuration Assign",
					"action": "Invoke action assign",
					"description": "Invoke action assign",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/deviceEnrollmentConfigurations/{{$parameter[\"deviceEnrollmentConfiguration-id\"]}}/microsoft.graph.assign"
						}
					}
				},
				{
					"name": "Device Management Device Enrollment Configurations Device Enrollment Configuration Set Priority",
					"value": "Device Management Device Enrollment Configurations Device Enrollment Configuration Set Priority",
					"action": "Invoke action setPriority",
					"description": "Invoke action setPriority",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/deviceEnrollmentConfigurations/{{$parameter[\"deviceEnrollmentConfiguration-id\"]}}/microsoft.graph.setPriority"
						}
					}
				},
				{
					"name": "Device Management Device Management Partners Device Management Partner Terminate",
					"value": "Device Management Device Management Partners Device Management Partner Terminate",
					"action": "Invoke action terminate",
					"description": "Invoke action terminate",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/deviceManagementPartners/{{$parameter[\"deviceManagementPartner-id\"]}}/microsoft.graph.terminate"
						}
					}
				},
				{
					"name": "Device Management Exchange Connectors Device Management Exchange Connector Sync",
					"value": "Device Management Exchange Connectors Device Management Exchange Connector Sync",
					"action": "Invoke action sync",
					"description": "Invoke action sync",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/exchangeConnectors/{{$parameter[\"deviceManagementExchangeConnector-id\"]}}/microsoft.graph.sync"
						}
					}
				},
				{
					"name": "Device Management Imported Windows Autopilot Device Identities Import",
					"value": "Device Management Imported Windows Autopilot Device Identities Import",
					"action": "Invoke action import",
					"description": "Invoke action import",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/importedWindowsAutopilotDeviceIdentities/microsoft.graph.import"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Bypass Activation Lock",
					"value": "Device Management Managed Devices Managed Device Bypass Activation Lock",
					"action": "Invoke action bypassActivationLock",
					"description": "Bypass activation lock",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.bypassActivationLock"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Clean Windows Device",
					"value": "Device Management Managed Devices Managed Device Clean Windows Device",
					"action": "Invoke action cleanWindowsDevice",
					"description": "Clean Windows device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.cleanWindowsDevice"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Delete User From Shared Apple Device",
					"value": "Device Management Managed Devices Managed Device Delete User From Shared Apple Device",
					"action": "Invoke action deleteUserFromSharedAppleDevice",
					"description": "Delete user from shared Apple device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.deleteUserFromSharedAppleDevice"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Disable Lost Mode",
					"value": "Device Management Managed Devices Managed Device Disable Lost Mode",
					"action": "Invoke action disableLostMode",
					"description": "Disable lost mode",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.disableLostMode"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Locate Device",
					"value": "Device Management Managed Devices Managed Device Locate Device",
					"action": "Invoke action locateDevice",
					"description": "Locate a device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.locateDevice"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Logout Shared Apple Device Active User",
					"value": "Device Management Managed Devices Managed Device Logout Shared Apple Device Active User",
					"action": "Invoke action logoutSharedAppleDeviceActiveUser",
					"description": "Logout shared Apple device active user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.logoutSharedAppleDeviceActiveUser"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Reboot Now",
					"value": "Device Management Managed Devices Managed Device Reboot Now",
					"action": "Invoke action rebootNow",
					"description": "Reboot device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.rebootNow"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Recover Passcode",
					"value": "Device Management Managed Devices Managed Device Recover Passcode",
					"action": "Invoke action recoverPasscode",
					"description": "Recover passcode",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.recoverPasscode"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Remote Lock",
					"value": "Device Management Managed Devices Managed Device Remote Lock",
					"action": "Invoke action remoteLock",
					"description": "Remote lock",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.remoteLock"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Request Remote Assistance",
					"value": "Device Management Managed Devices Managed Device Request Remote Assistance",
					"action": "Invoke action requestRemoteAssistance",
					"description": "Request remote assistance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.requestRemoteAssistance"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Reset Passcode",
					"value": "Device Management Managed Devices Managed Device Reset Passcode",
					"action": "Invoke action resetPasscode",
					"description": "Reset passcode",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.resetPasscode"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Retire",
					"value": "Device Management Managed Devices Managed Device Retire",
					"action": "Invoke action retire",
					"description": "Retire a device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.retire"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Shut Down",
					"value": "Device Management Managed Devices Managed Device Shut Down",
					"action": "Invoke action shutDown",
					"description": "Shut down device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.shutDown"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Sync Device",
					"value": "Device Management Managed Devices Managed Device Sync Device",
					"action": "Invoke action syncDevice",
					"description": "Invoke action syncDevice",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.syncDevice"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Update Windows Device Account",
					"value": "Device Management Managed Devices Managed Device Update Windows Device Account",
					"action": "Invoke action updateWindowsDeviceAccount",
					"description": "Invoke action updateWindowsDeviceAccount",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.updateWindowsDeviceAccount"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Windows Defender Scan",
					"value": "Device Management Managed Devices Managed Device Windows Defender Scan",
					"action": "Invoke action windowsDefenderScan",
					"description": "Invoke action windowsDefenderScan",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.windowsDefenderScan"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Windows Defender Update Signatures",
					"value": "Device Management Managed Devices Managed Device Windows Defender Update Signatures",
					"action": "Invoke action windowsDefenderUpdateSignatures",
					"description": "Invoke action windowsDefenderUpdateSignatures",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.windowsDefenderUpdateSignatures"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Managed Device Wipe",
					"value": "Device Management Managed Devices Managed Device Wipe",
					"action": "Invoke action wipe",
					"description": "Wipe a device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.wipe"
						}
					}
				},
				{
					"name": "Device Management Notification Message Templates Notification Message Template Send Test Message",
					"value": "Device Management Notification Message Templates Notification Message Template Send Test Message",
					"action": "Invoke action sendTestMessage",
					"description": "Sends test message using the specified notificationMessageTemplate in the default locale",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/notificationMessageTemplates/{{$parameter[\"notificationMessageTemplate-id\"]}}/microsoft.graph.sendTestMessage"
						}
					}
				},
				{
					"name": "Device Management Remote Assistance Partners Remote Assistance Partner Begin Onboarding",
					"value": "Device Management Remote Assistance Partners Remote Assistance Partner Begin Onboarding",
					"action": "Invoke action beginOnboarding",
					"description": "A request to start onboarding.  Must be coupled with the appropriate TeamViewer account information",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/remoteAssistancePartners/{{$parameter[\"remoteAssistancePartner-id\"]}}/microsoft.graph.beginOnboarding"
						}
					}
				},
				{
					"name": "Device Management Remote Assistance Partners Remote Assistance Partner Disconnect",
					"value": "Device Management Remote Assistance Partners Remote Assistance Partner Disconnect",
					"action": "Invoke action disconnect",
					"description": "A request to remove the active TeamViewer connector",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/remoteAssistancePartners/{{$parameter[\"remoteAssistancePartner-id\"]}}/microsoft.graph.disconnect"
						}
					}
				},
				{
					"name": "Device Management Reports Get Cached Report",
					"value": "Device Management Reports Get Cached Report",
					"action": "Invoke action getCachedReport",
					"description": "Invoke action getCachedReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getCachedReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Compliance Policy Non Compliance Report",
					"value": "Device Management Reports Get Compliance Policy Non Compliance Report",
					"action": "Invoke action getCompliancePolicyNonComplianceReport",
					"description": "Invoke action getCompliancePolicyNonComplianceReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getCompliancePolicyNonComplianceReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Compliance Policy Non Compliance Summary Report",
					"value": "Device Management Reports Get Compliance Policy Non Compliance Summary Report",
					"action": "Invoke action getCompliancePolicyNonComplianceSummaryReport",
					"description": "Invoke action getCompliancePolicyNonComplianceSummaryReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getCompliancePolicyNonComplianceSummaryReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Compliance Setting Non Compliance Report",
					"value": "Device Management Reports Get Compliance Setting Non Compliance Report",
					"action": "Invoke action getComplianceSettingNonComplianceReport",
					"description": "Invoke action getComplianceSettingNonComplianceReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getComplianceSettingNonComplianceReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Configuration Policy Non Compliance Report",
					"value": "Device Management Reports Get Configuration Policy Non Compliance Report",
					"action": "Invoke action getConfigurationPolicyNonComplianceReport",
					"description": "Invoke action getConfigurationPolicyNonComplianceReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getConfigurationPolicyNonComplianceReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Configuration Policy Non Compliance Summary Report",
					"value": "Device Management Reports Get Configuration Policy Non Compliance Summary Report",
					"action": "Invoke action getConfigurationPolicyNonComplianceSummaryReport",
					"description": "Invoke action getConfigurationPolicyNonComplianceSummaryReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getConfigurationPolicyNonComplianceSummaryReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Configuration Setting Non Compliance Report",
					"value": "Device Management Reports Get Configuration Setting Non Compliance Report",
					"action": "Invoke action getConfigurationSettingNonComplianceReport",
					"description": "Invoke action getConfigurationSettingNonComplianceReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getConfigurationSettingNonComplianceReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Device Management Intent Per Setting Contributing Profiles",
					"value": "Device Management Reports Get Device Management Intent Per Setting Contributing Profiles",
					"action": "Invoke action getDeviceManagementIntentPerSettingContributingProfiles",
					"description": "Invoke action getDeviceManagementIntentPerSettingContributingProfiles",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getDeviceManagementIntentPerSettingContributingProfiles"
						}
					}
				},
				{
					"name": "Device Management Reports Get Device Management Intent Settings Report",
					"value": "Device Management Reports Get Device Management Intent Settings Report",
					"action": "Invoke action getDeviceManagementIntentSettingsReport",
					"description": "Invoke action getDeviceManagementIntentSettingsReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getDeviceManagementIntentSettingsReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Device Non Compliance Report",
					"value": "Device Management Reports Get Device Non Compliance Report",
					"action": "Invoke action getDeviceNonComplianceReport",
					"description": "Invoke action getDeviceNonComplianceReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getDeviceNonComplianceReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Devices Without Compliance Policy Report",
					"value": "Device Management Reports Get Devices Without Compliance Policy Report",
					"action": "Invoke action getDevicesWithoutCompliancePolicyReport",
					"description": "Invoke action getDevicesWithoutCompliancePolicyReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getDevicesWithoutCompliancePolicyReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Historical Report",
					"value": "Device Management Reports Get Historical Report",
					"action": "Invoke action getHistoricalReport",
					"description": "Invoke action getHistoricalReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getHistoricalReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Noncompliant Devices And Settings Report",
					"value": "Device Management Reports Get Noncompliant Devices And Settings Report",
					"action": "Invoke action getNoncompliantDevicesAndSettingsReport",
					"description": "Invoke action getNoncompliantDevicesAndSettingsReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getNoncompliantDevicesAndSettingsReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Policy Non Compliance Metadata",
					"value": "Device Management Reports Get Policy Non Compliance Metadata",
					"action": "Invoke action getPolicyNonComplianceMetadata",
					"description": "Invoke action getPolicyNonComplianceMetadata",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getPolicyNonComplianceMetadata"
						}
					}
				},
				{
					"name": "Device Management Reports Get Policy Non Compliance Report",
					"value": "Device Management Reports Get Policy Non Compliance Report",
					"action": "Invoke action getPolicyNonComplianceReport",
					"description": "Invoke action getPolicyNonComplianceReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getPolicyNonComplianceReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Policy Non Compliance Summary Report",
					"value": "Device Management Reports Get Policy Non Compliance Summary Report",
					"action": "Invoke action getPolicyNonComplianceSummaryReport",
					"description": "Invoke action getPolicyNonComplianceSummaryReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getPolicyNonComplianceSummaryReport"
						}
					}
				},
				{
					"name": "Device Management Reports Get Report Filters",
					"value": "Device Management Reports Get Report Filters",
					"action": "Invoke action getReportFilters",
					"description": "Invoke action getReportFilters",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getReportFilters"
						}
					}
				},
				{
					"name": "Device Management Reports Get Setting Non Compliance Report",
					"value": "Device Management Reports Get Setting Non Compliance Report",
					"action": "Invoke action getSettingNonComplianceReport",
					"description": "Invoke action getSettingNonComplianceReport",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/reports/microsoft.graph.getSettingNonComplianceReport"
						}
					}
				},
				{
					"name": "Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Assign User To Device",
					"value": "Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Assign User To Device",
					"action": "Invoke action assignUserToDevice",
					"description": "Assigns user to Autopilot devices.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/windowsAutopilotDeviceIdentities/{{$parameter[\"windowsAutopilotDeviceIdentity-id\"]}}/microsoft.graph.assignUserToDevice"
						}
					}
				},
				{
					"name": "Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Unassign User From Device",
					"value": "Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Unassign User From Device",
					"action": "Invoke action unassignUserFromDevice",
					"description": "Unassigns the user from an Autopilot device.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/windowsAutopilotDeviceIdentities/{{$parameter[\"windowsAutopilotDeviceIdentity-id\"]}}/microsoft.graph.unassignUserFromDevice"
						}
					}
				},
				{
					"name": "Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Update Device Properties",
					"value": "Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Update Device Properties",
					"action": "Invoke action updateDeviceProperties",
					"description": "Updates properties on Autopilot devices.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/windowsAutopilotDeviceIdentities/{{$parameter[\"windowsAutopilotDeviceIdentity-id\"]}}/microsoft.graph.updateDeviceProperties"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/microsoft.graph.assign",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Device Compliance Policies Device Compliance Policy Assign"
					]
				}
			}
		},
		{
			"displayName": "Assignments",
			"name": "assignments",
			"type": "json",
			"default": "[\n  {\n    \"target\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "assignments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Device Compliance Policies Device Compliance Policy Assign"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/microsoft.graph.scheduleActionsForRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Device Compliance Policies Device Compliance Policy Schedule Actions For Rules"
					]
				}
			}
		},
		{
			"displayName": "Device Compliance Scheduled Action For Rules",
			"name": "deviceComplianceScheduledActionForRules",
			"type": "json",
			"default": "[\n  {\n    \"scheduledActionConfigurations\": [\n      {\n        \"notificationMessageCCList\": [\n          null\n        ]\n      }\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "deviceComplianceScheduledActionForRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Device Compliance Policies Device Compliance Policy Schedule Actions For Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/deviceConfigurations/{deviceConfiguration-id}/microsoft.graph.assign",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Device Configurations Device Configuration Assign"
					]
				}
			}
		},
		{
			"displayName": "Assignments",
			"name": "assignments",
			"type": "json",
			"default": "[\n  {\n    \"target\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "assignments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Device Configurations Device Configuration Assign"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}/microsoft.graph.assign",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Device Enrollment Configurations Device Enrollment Configuration Assign"
					]
				}
			}
		},
		{
			"displayName": "Enrollment Configuration Assignments",
			"name": "enrollmentConfigurationAssignments",
			"type": "json",
			"default": "[\n  {\n    \"target\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "enrollmentConfigurationAssignments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Device Enrollment Configurations Device Enrollment Configuration Assign"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}/microsoft.graph.setPriority",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Device Enrollment Configurations Device Enrollment Configuration Set Priority"
					]
				}
			}
		},
		{
			"displayName": "Priority",
			"name": "priority",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "priority",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Device Enrollment Configurations Device Enrollment Configuration Set Priority"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/deviceManagementPartners/{deviceManagementPartner-id}/microsoft.graph.terminate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Device Management Partners Device Management Partner Terminate"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/exchangeConnectors/{deviceManagementExchangeConnector-id}/microsoft.graph.sync",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Exchange Connectors Device Management Exchange Connector Sync"
					]
				}
			}
		},
		{
			"displayName": "Sync Type",
			"name": "syncType",
			"type": "options",
			"default": "fullSync",
			"description": "The type of Exchange Connector sync requested.",
			"options": [
				{
					"name": "Full Sync",
					"value": "fullSync"
				},
				{
					"name": "Delta Sync",
					"value": "deltaSync"
				}
			],
			"routing": {
				"send": {
					"property": "syncType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Exchange Connectors Device Management Exchange Connector Sync"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/importedWindowsAutopilotDeviceIdentities/microsoft.graph.import",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Imported Windows Autopilot Device Identities Import"
					]
				}
			}
		},
		{
			"displayName": "Imported Windows Autopilot Device Identities",
			"name": "importedWindowsAutopilotDeviceIdentities",
			"type": "json",
			"default": "[\n  {\n    \"state\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "importedWindowsAutopilotDeviceIdentities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Imported Windows Autopilot Device Identities Import"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.bypassActivationLock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Bypass Activation Lock"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.cleanWindowsDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Clean Windows Device"
					]
				}
			}
		},
		{
			"displayName": "Keep User Data",
			"name": "keepUserData",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "keepUserData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Clean Windows Device"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.deleteUserFromSharedAppleDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Delete User From Shared Apple Device"
					]
				}
			}
		},
		{
			"displayName": "User Principal Name",
			"name": "userPrincipalName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userPrincipalName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Delete User From Shared Apple Device"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.disableLostMode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Disable Lost Mode"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.locateDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Locate Device"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.logoutSharedAppleDeviceActiveUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Logout Shared Apple Device Active User"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.rebootNow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Reboot Now"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.recoverPasscode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Recover Passcode"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.remoteLock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Remote Lock"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.requestRemoteAssistance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Request Remote Assistance"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.resetPasscode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Reset Passcode"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.retire",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Retire"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.shutDown",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Shut Down"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.syncDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Sync Device"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.updateWindowsDeviceAccount",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Update Windows Device Account"
					]
				}
			}
		},
		{
			"displayName": "Update Windows Device Account Action Parameter",
			"name": "updateWindowsDeviceAccountActionParameter",
			"type": "json",
			"default": "{\n  \"deviceAccount\": {}\n}",
			"routing": {
				"send": {
					"property": "updateWindowsDeviceAccountActionParameter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Update Windows Device Account"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.windowsDefenderScan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Windows Defender Scan"
					]
				}
			}
		},
		{
			"displayName": "Quick Scan",
			"name": "quickScan",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "quickScan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Windows Defender Scan"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.windowsDefenderUpdateSignatures",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Windows Defender Update Signatures"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.wipe",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Wipe"
					]
				}
			}
		},
		{
			"displayName": "Keep Enrollment Data",
			"name": "keepEnrollmentData",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "keepEnrollmentData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Wipe"
					]
				}
			}
		},
		{
			"displayName": "Keep User Data",
			"name": "keepUserData",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "keepUserData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Wipe"
					]
				}
			}
		},
		{
			"displayName": "Mac Os Unlock Code",
			"name": "macOsUnlockCode",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "macOsUnlockCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Wipe"
					]
				}
			}
		},
		{
			"displayName": "Persist Esim Data Plan",
			"name": "persistEsimDataPlan",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "persistEsimDataPlan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Managed Devices Managed Device Wipe"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/notificationMessageTemplates/{notificationMessageTemplate-id}/microsoft.graph.sendTestMessage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Notification Message Templates Notification Message Template Send Test Message"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/remoteAssistancePartners/{remoteAssistancePartner-id}/microsoft.graph.beginOnboarding",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Remote Assistance Partners Remote Assistance Partner Begin Onboarding"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/remoteAssistancePartners/{remoteAssistancePartner-id}/microsoft.graph.disconnect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Remote Assistance Partners Remote Assistance Partner Disconnect"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getCachedReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Cached Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Cached Report"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Cached Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Cached Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Cached Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Cached Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Cached Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Cached Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getCompliancePolicyNonComplianceReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getCompliancePolicyNonComplianceSummaryReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getComplianceSettingNonComplianceReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Compliance Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getConfigurationPolicyNonComplianceReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getConfigurationPolicyNonComplianceSummaryReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getConfigurationSettingNonComplianceReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Configuration Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getDeviceManagementIntentPerSettingContributingProfiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Per Setting Contributing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Per Setting Contributing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Per Setting Contributing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Per Setting Contributing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Per Setting Contributing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Per Setting Contributing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Per Setting Contributing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Per Setting Contributing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Per Setting Contributing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Per Setting Contributing Profiles"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getDeviceManagementIntentSettingsReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Management Intent Settings Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getDeviceNonComplianceReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Device Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getDevicesWithoutCompliancePolicyReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Devices Without Compliance Policy Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Devices Without Compliance Policy Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Devices Without Compliance Policy Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Devices Without Compliance Policy Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Devices Without Compliance Policy Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Devices Without Compliance Policy Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Devices Without Compliance Policy Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Devices Without Compliance Policy Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Devices Without Compliance Policy Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Devices Without Compliance Policy Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getHistoricalReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Historical Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Historical Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Historical Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Historical Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Historical Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Historical Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Historical Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Historical Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Historical Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getNoncompliantDevicesAndSettingsReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Noncompliant Devices And Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Noncompliant Devices And Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Noncompliant Devices And Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Noncompliant Devices And Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Noncompliant Devices And Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Noncompliant Devices And Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Noncompliant Devices And Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Noncompliant Devices And Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Noncompliant Devices And Settings Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Noncompliant Devices And Settings Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getPolicyNonComplianceMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Metadata"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Metadata"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Metadata"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Metadata"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Metadata"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Metadata"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Metadata"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Metadata"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Metadata"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getPolicyNonComplianceReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getPolicyNonComplianceSummaryReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Policy Non Compliance Summary Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getReportFilters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Report Filters"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Report Filters"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Report Filters"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Report Filters"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Report Filters"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Report Filters"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Report Filters"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Report Filters"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Report Filters"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Report Filters"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/reports/microsoft.graph.getSettingNonComplianceReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "orderBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "select",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "select",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "skip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "top",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Reports Get Setting Non Compliance Report"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/windowsAutopilotDeviceIdentities/{windowsAutopilotDeviceIdentity-id}/microsoft.graph.assignUserToDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Assign User To Device"
					]
				}
			}
		},
		{
			"displayName": "Addressable User Name",
			"name": "addressableUserName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "addressableUserName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Assign User To Device"
					]
				}
			}
		},
		{
			"displayName": "User Principal Name",
			"name": "userPrincipalName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userPrincipalName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Assign User To Device"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/windowsAutopilotDeviceIdentities/{windowsAutopilotDeviceIdentity-id}/microsoft.graph.unassignUserFromDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Unassign User From Device"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/windowsAutopilotDeviceIdentities/{windowsAutopilotDeviceIdentity-id}/microsoft.graph.updateDeviceProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Update Device Properties"
					]
				}
			}
		},
		{
			"displayName": "Addressable User Name",
			"name": "addressableUserName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "addressableUserName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Update Device Properties"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Update Device Properties"
					]
				}
			}
		},
		{
			"displayName": "Group Tag",
			"name": "groupTag",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupTag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Update Device Properties"
					]
				}
			}
		},
		{
			"displayName": "User Principal Name",
			"name": "userPrincipalName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userPrincipalName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Actions"
					],
					"operation": [
						"Device Management Windows Autopilot Device Identities Windows Autopilot Device Identity Update Device Properties"
					]
				}
			}
		},
];
