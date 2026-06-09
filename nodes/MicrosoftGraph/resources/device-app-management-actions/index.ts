import type { INodeProperties } from 'n8n-workflow';

export const deviceAppManagementActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					]
				}
			},
			"options": [
				{
					"name": "Device App Management Managed App Policies Managed App Policy Target Apps",
					"value": "Device App Management Managed App Policies Managed App Policy Target Apps",
					"action": "Invoke action targetApps",
					"description": "Invoke action targetApps",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceAppManagement/managedAppPolicies/{{$parameter[\"managedAppPolicy-id\"]}}/microsoft.graph.targetApps"
						}
					}
				},
				{
					"name": "Device App Management Managed App Registrations Managed App Registration Applied Policies Managed App Policy Target Apps",
					"value": "Device App Management Managed App Registrations Managed App Registration Applied Policies Managed App Policy Target Apps",
					"action": "Invoke action targetApps",
					"description": "Invoke action targetApps",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceAppManagement/managedAppRegistrations/{{$parameter[\"managedAppRegistration-id\"]}}/appliedPolicies/{{$parameter[\"managedAppPolicy-id\"]}}/microsoft.graph.targetApps"
						}
					}
				},
				{
					"name": "Device App Management Managed App Registrations Managed App Registration Intended Policies Managed App Policy Target Apps",
					"value": "Device App Management Managed App Registrations Managed App Registration Intended Policies Managed App Policy Target Apps",
					"action": "Invoke action targetApps",
					"description": "Invoke action targetApps",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceAppManagement/managedAppRegistrations/{{$parameter[\"managedAppRegistration-id\"]}}/intendedPolicies/{{$parameter[\"managedAppPolicy-id\"]}}/microsoft.graph.targetApps"
						}
					}
				},
				{
					"name": "Device App Management Managed E Books Managed E Book Assign",
					"value": "Device App Management Managed E Books Managed E Book Assign",
					"action": "Invoke action assign",
					"description": "Invoke action assign",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceAppManagement/managedEBooks/{{$parameter[\"managedEBook-id\"]}}/microsoft.graph.assign"
						}
					}
				},
				{
					"name": "Device App Management Sync Microsoft Store For Business Apps",
					"value": "Device App Management Sync Microsoft Store For Business Apps",
					"action": "Invoke action syncMicrosoftStoreForBusinessApps",
					"description": "Syncs Intune account with Microsoft Store For Business",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceAppManagement/microsoft.graph.syncMicrosoftStoreForBusinessApps"
						}
					}
				},
				{
					"name": "Device App Management Mobile App Configurations Managed Device Mobile App Configuration Assign",
					"value": "Device App Management Mobile App Configurations Managed Device Mobile App Configuration Assign",
					"action": "Invoke action assign",
					"description": "Invoke action assign",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceAppManagement/mobileAppConfigurations/{{$parameter[\"managedDeviceMobileAppConfiguration-id\"]}}/microsoft.graph.assign"
						}
					}
				},
				{
					"name": "Device App Management Mobile Apps Mobile App Assign",
					"value": "Device App Management Mobile Apps Mobile App Assign",
					"action": "Invoke action assign",
					"description": "Invoke action assign",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceAppManagement/mobileApps/{{$parameter[\"mobileApp-id\"]}}/microsoft.graph.assign"
						}
					}
				},
				{
					"name": "Device App Management Targeted Managed App Configurations Targeted Managed App Configuration Assign",
					"value": "Device App Management Targeted Managed App Configurations Targeted Managed App Configuration Assign",
					"action": "Invoke action assign",
					"description": "Invoke action assign",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceAppManagement/targetedManagedAppConfigurations/{{$parameter[\"targetedManagedAppConfiguration-id\"]}}/microsoft.graph.assign"
						}
					}
				},
				{
					"name": "Device App Management Targeted Managed App Configurations Targeted Managed App Configuration Target Apps",
					"value": "Device App Management Targeted Managed App Configurations Targeted Managed App Configuration Target Apps",
					"action": "Invoke action targetApps",
					"description": "Invoke action targetApps",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceAppManagement/targetedManagedAppConfigurations/{{$parameter[\"targetedManagedAppConfiguration-id\"]}}/microsoft.graph.targetApps"
						}
					}
				},
				{
					"name": "Device App Management Vpp Tokens Vpp Token Sync Licenses",
					"value": "Device App Management Vpp Tokens Vpp Token Sync Licenses",
					"action": "Invoke action syncLicenses",
					"description": "Syncs licenses associated with a specific appleVolumePurchaseProgramToken",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceAppManagement/vppTokens/{{$parameter[\"vppToken-id\"]}}/microsoft.graph.syncLicenses"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /deviceAppManagement/managedAppPolicies/{managedAppPolicy-id}/microsoft.graph.targetApps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Managed App Policies Managed App Policy Target Apps"
					]
				}
			}
		},
		{
			"displayName": "Apps",
			"name": "apps",
			"type": "json",
			"default": "[\n  {\n    \"mobileAppIdentifier\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "apps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Managed App Policies Managed App Policy Target Apps"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/appliedPolicies/{managedAppPolicy-id}/microsoft.graph.targetApps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Managed App Registrations Managed App Registration Applied Policies Managed App Policy Target Apps"
					]
				}
			}
		},
		{
			"displayName": "Apps",
			"name": "apps",
			"type": "json",
			"default": "[\n  {\n    \"mobileAppIdentifier\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "apps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Managed App Registrations Managed App Registration Applied Policies Managed App Policy Target Apps"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/intendedPolicies/{managedAppPolicy-id}/microsoft.graph.targetApps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Managed App Registrations Managed App Registration Intended Policies Managed App Policy Target Apps"
					]
				}
			}
		},
		{
			"displayName": "Apps",
			"name": "apps",
			"type": "json",
			"default": "[\n  {\n    \"mobileAppIdentifier\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "apps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Managed App Registrations Managed App Registration Intended Policies Managed App Policy Target Apps"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceAppManagement/managedEBooks/{managedEBook-id}/microsoft.graph.assign",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Managed E Books Managed E Book Assign"
					]
				}
			}
		},
		{
			"displayName": "Managed E Book Assignments",
			"name": "managedEBookAssignments",
			"type": "json",
			"default": "[\n  {\n    \"target\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "managedEBookAssignments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Managed E Books Managed E Book Assign"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceAppManagement/microsoft.graph.syncMicrosoftStoreForBusinessApps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Sync Microsoft Store For Business Apps"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/microsoft.graph.assign",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Mobile App Configurations Managed Device Mobile App Configuration Assign"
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
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Mobile App Configurations Managed Device Mobile App Configuration Assign"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceAppManagement/mobileApps/{mobileApp-id}/microsoft.graph.assign",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Mobile Apps Mobile App Assign"
					]
				}
			}
		},
		{
			"displayName": "Mobile App Assignments",
			"name": "mobileAppAssignments",
			"type": "json",
			"default": "[\n  {\n    \"settings\": {},\n    \"target\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "mobileAppAssignments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Mobile Apps Mobile App Assign"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/microsoft.graph.assign",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Targeted Managed App Configurations Targeted Managed App Configuration Assign"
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
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Targeted Managed App Configurations Targeted Managed App Configuration Assign"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/microsoft.graph.targetApps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Targeted Managed App Configurations Targeted Managed App Configuration Target Apps"
					]
				}
			}
		},
		{
			"displayName": "App Group Type",
			"name": "appGroupType",
			"type": "options",
			"default": "selectedPublicApps",
			"description": "Indicates a collection of apps to target which can be one of several pre-defined lists of apps or a manually selected list of apps",
			"options": [
				{
					"name": "Selected Public Apps",
					"value": "selectedPublicApps"
				},
				{
					"name": "All Core Microsoft Apps",
					"value": "allCoreMicrosoftApps"
				},
				{
					"name": "All Microsoft Apps",
					"value": "allMicrosoftApps"
				},
				{
					"name": "All Apps",
					"value": "allApps"
				}
			],
			"routing": {
				"send": {
					"property": "appGroupType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Targeted Managed App Configurations Targeted Managed App Configuration Target Apps"
					]
				}
			}
		},
		{
			"displayName": "Apps",
			"name": "apps",
			"type": "json",
			"default": "[\n  {\n    \"mobileAppIdentifier\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "apps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Targeted Managed App Configurations Targeted Managed App Configuration Target Apps"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceAppManagement/vppTokens/{vppToken-id}/microsoft.graph.syncLicenses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Actions"
					],
					"operation": [
						"Device App Management Vpp Tokens Vpp Token Sync Licenses"
					]
				}
			}
		},
];
