import type { INodeProperties } from 'n8n-workflow';

export const deviceManagementManagedDeviceDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					]
				}
			},
			"options": [
				{
					"name": "Device Management List Managed Devices",
					"value": "Device Management List Managed Devices",
					"action": "Get managedDevices from deviceManagement",
					"description": "The list of managed devices.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/managedDevices"
						}
					}
				},
				{
					"name": "Device Management Create Managed Devices",
					"value": "Device Management Create Managed Devices",
					"action": "Create new navigation property to managedDevices for deviceManagement",
					"description": "Create new navigation property to managedDevices for deviceManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices"
						}
					}
				},
				{
					"name": "Device Management Delete Managed Devices",
					"value": "Device Management Delete Managed Devices",
					"action": "Delete navigation property managedDevices for deviceManagement",
					"description": "Delete navigation property managedDevices for deviceManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}"
						}
					}
				},
				{
					"name": "Device Management Get Managed Devices",
					"value": "Device Management Get Managed Devices",
					"action": "Get managedDevices from deviceManagement",
					"description": "The list of managed devices.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}"
						}
					}
				},
				{
					"name": "Device Management Update Managed Devices",
					"value": "Device Management Update Managed Devices",
					"action": "Update the navigation property managedDevices in deviceManagement",
					"description": "Update the navigation property managedDevices in deviceManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Delete Device Category",
					"value": "Device Management Managed Devices Delete Device Category",
					"action": "Delete navigation property deviceCategory for deviceManagement",
					"description": "Delete navigation property deviceCategory for deviceManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCategory"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Get Device Category",
					"value": "Device Management Managed Devices Get Device Category",
					"action": "Get deviceCategory from deviceManagement",
					"description": "Device category",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCategory"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Update Device Category",
					"value": "Device Management Managed Devices Update Device Category",
					"action": "Update the navigation property deviceCategory in deviceManagement",
					"description": "Update the navigation property deviceCategory in deviceManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCategory"
						}
					}
				},
				{
					"name": "Device Management Managed Devices List Device Compliance Policy States",
					"value": "Device Management Managed Devices List Device Compliance Policy States",
					"action": "Get deviceCompliancePolicyStates from deviceManagement",
					"description": "Device compliance policy states for this device.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCompliancePolicyStates"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Create Device Compliance Policy States",
					"value": "Device Management Managed Devices Create Device Compliance Policy States",
					"action": "Create new navigation property to deviceCompliancePolicyStates for deviceManagement",
					"description": "Create new navigation property to deviceCompliancePolicyStates for deviceManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCompliancePolicyStates"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Delete Device Compliance Policy States",
					"value": "Device Management Managed Devices Delete Device Compliance Policy States",
					"action": "Delete navigation property deviceCompliancePolicyStates for deviceManagement",
					"description": "Delete navigation property deviceCompliancePolicyStates for deviceManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCompliancePolicyStates/{{$parameter[\"deviceCompliancePolicyState-id\"]}}"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Get Device Compliance Policy States",
					"value": "Device Management Managed Devices Get Device Compliance Policy States",
					"action": "Get deviceCompliancePolicyStates from deviceManagement",
					"description": "Device compliance policy states for this device.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCompliancePolicyStates/{{$parameter[\"deviceCompliancePolicyState-id\"]}}"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Update Device Compliance Policy States",
					"value": "Device Management Managed Devices Update Device Compliance Policy States",
					"action": "Update the navigation property deviceCompliancePolicyStates in deviceManagement",
					"description": "Update the navigation property deviceCompliancePolicyStates in deviceManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCompliancePolicyStates/{{$parameter[\"deviceCompliancePolicyState-id\"]}}"
						}
					}
				},
				{
					"name": "Device Management Managed Devices List Device Configuration States",
					"value": "Device Management Managed Devices List Device Configuration States",
					"action": "Get deviceConfigurationStates from deviceManagement",
					"description": "Device configuration states for this device.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceConfigurationStates"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Create Device Configuration States",
					"value": "Device Management Managed Devices Create Device Configuration States",
					"action": "Create new navigation property to deviceConfigurationStates for deviceManagement",
					"description": "Create new navigation property to deviceConfigurationStates for deviceManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceConfigurationStates"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Delete Device Configuration States",
					"value": "Device Management Managed Devices Delete Device Configuration States",
					"action": "Delete navigation property deviceConfigurationStates for deviceManagement",
					"description": "Delete navigation property deviceConfigurationStates for deviceManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceConfigurationStates/{{$parameter[\"deviceConfigurationState-id\"]}}"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Get Device Configuration States",
					"value": "Device Management Managed Devices Get Device Configuration States",
					"action": "Get deviceConfigurationStates from deviceManagement",
					"description": "Device configuration states for this device.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceConfigurationStates/{{$parameter[\"deviceConfigurationState-id\"]}}"
						}
					}
				},
				{
					"name": "Device Management Managed Devices Update Device Configuration States",
					"value": "Device Management Managed Devices Update Device Configuration States",
					"action": "Update the navigation property deviceConfigurationStates in deviceManagement",
					"description": "Update the navigation property deviceConfigurationStates in deviceManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceConfigurationStates/{{$parameter[\"deviceConfigurationState-id\"]}}"
						}
					}
				},
				{
					"name": "Device Management Managed Devices List Users",
					"value": "Device Management Managed Devices List Users",
					"action": "Get users from deviceManagement",
					"description": "The primary users associated with the managed device.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/managedDevices/{{$parameter[\"managedDevice-id\"]}}/users"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /deviceManagement/managedDevices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management List Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management List Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management List Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management List Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management List Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management List Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management List Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management List Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management List Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Create Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Create Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "DELETE /deviceManagement/managedDevices/{managedDevice-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Delete Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Delete Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "GET /deviceManagement/managedDevices/{managedDevice-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Get Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Get Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Get Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "PATCH /deviceManagement/managedDevices/{managedDevice-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Update Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "PATCH /deviceManagement/managedDevices/{managedDevice-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Update Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "DELETE /deviceManagement/managedDevices/{managedDevice-id}/deviceCategory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Delete Device Category"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Delete Device Category"
					]
				}
			}
		},
		{
			"displayName": "GET /deviceManagement/managedDevices/{managedDevice-id}/deviceCategory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Get Device Category"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Get Device Category"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Get Device Category"
					]
				}
			}
		},
		{
			"displayName": "PATCH /deviceManagement/managedDevices/{managedDevice-id}/deviceCategory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Update Device Category"
					]
				}
			}
		},
		{
			"displayName": "PATCH /deviceManagement/managedDevices/{managedDevice-id}/deviceCategory<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Update Device Category"
					]
				}
			}
		},
		{
			"displayName": "GET /deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Create Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Create Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "DELETE /deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates/{deviceCompliancePolicyState-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Delete Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Delete Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "GET /deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates/{deviceCompliancePolicyState-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Get Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Get Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Get Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "PATCH /deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates/{deviceCompliancePolicyState-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Update Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "PATCH /deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates/{deviceCompliancePolicyState-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Update Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "GET /deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Create Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "POST /deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Create Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "DELETE /deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates/{deviceConfigurationState-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Delete Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Delete Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "GET /deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates/{deviceConfigurationState-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Get Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Get Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Get Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "PATCH /deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates/{deviceConfigurationState-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Update Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "PATCH /deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates/{deviceConfigurationState-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices Update Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "GET /deviceManagement/managedDevices/{managedDevice-id}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Users"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Users"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Users"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Users"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Users"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Users"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Users"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Users"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Managed Device"
					],
					"operation": [
						"Device Management Managed Devices List Users"
					]
				}
			}
		},
];
