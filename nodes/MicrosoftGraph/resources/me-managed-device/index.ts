import type { INodeProperties } from 'n8n-workflow';

export const meManagedDeviceDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					]
				}
			},
			"options": [
				{
					"name": "Me List Managed Devices",
					"value": "Me List Managed Devices",
					"action": "Get managedDevices from me",
					"description": "The managed devices associated with the user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/managedDevices"
						}
					}
				},
				{
					"name": "Me Create Managed Devices",
					"value": "Me Create Managed Devices",
					"action": "Create new navigation property to managedDevices for me",
					"description": "Create new navigation property to managedDevices for me",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/me/managedDevices"
						}
					}
				},
				{
					"name": "Me Delete Managed Devices",
					"value": "Me Delete Managed Devices",
					"action": "Delete navigation property managedDevices for me",
					"description": "Delete navigation property managedDevices for me",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}"
						}
					}
				},
				{
					"name": "Me Get Managed Devices",
					"value": "Me Get Managed Devices",
					"action": "Get managedDevices from me",
					"description": "The managed devices associated with the user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}"
						}
					}
				},
				{
					"name": "Me Update Managed Devices",
					"value": "Me Update Managed Devices",
					"action": "Update the navigation property managedDevices in me",
					"description": "Update the navigation property managedDevices in me",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}"
						}
					}
				},
				{
					"name": "Me Managed Devices Delete Device Category",
					"value": "Me Managed Devices Delete Device Category",
					"action": "Delete navigation property deviceCategory for me",
					"description": "Delete navigation property deviceCategory for me",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCategory"
						}
					}
				},
				{
					"name": "Me Managed Devices Get Device Category",
					"value": "Me Managed Devices Get Device Category",
					"action": "Get deviceCategory from me",
					"description": "Device category",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCategory"
						}
					}
				},
				{
					"name": "Me Managed Devices Update Device Category",
					"value": "Me Managed Devices Update Device Category",
					"action": "Update the navigation property deviceCategory in me",
					"description": "Update the navigation property deviceCategory in me",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCategory"
						}
					}
				},
				{
					"name": "Me Managed Devices List Device Compliance Policy States",
					"value": "Me Managed Devices List Device Compliance Policy States",
					"action": "Get deviceCompliancePolicyStates from me",
					"description": "Device compliance policy states for this device.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCompliancePolicyStates"
						}
					}
				},
				{
					"name": "Me Managed Devices Create Device Compliance Policy States",
					"value": "Me Managed Devices Create Device Compliance Policy States",
					"action": "Create new navigation property to deviceCompliancePolicyStates for me",
					"description": "Create new navigation property to deviceCompliancePolicyStates for me",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCompliancePolicyStates"
						}
					}
				},
				{
					"name": "Me Managed Devices Delete Device Compliance Policy States",
					"value": "Me Managed Devices Delete Device Compliance Policy States",
					"action": "Delete navigation property deviceCompliancePolicyStates for me",
					"description": "Delete navigation property deviceCompliancePolicyStates for me",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCompliancePolicyStates/{{$parameter[\"deviceCompliancePolicyState-id\"]}}"
						}
					}
				},
				{
					"name": "Me Managed Devices Get Device Compliance Policy States",
					"value": "Me Managed Devices Get Device Compliance Policy States",
					"action": "Get deviceCompliancePolicyStates from me",
					"description": "Device compliance policy states for this device.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCompliancePolicyStates/{{$parameter[\"deviceCompliancePolicyState-id\"]}}"
						}
					}
				},
				{
					"name": "Me Managed Devices Update Device Compliance Policy States",
					"value": "Me Managed Devices Update Device Compliance Policy States",
					"action": "Update the navigation property deviceCompliancePolicyStates in me",
					"description": "Update the navigation property deviceCompliancePolicyStates in me",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceCompliancePolicyStates/{{$parameter[\"deviceCompliancePolicyState-id\"]}}"
						}
					}
				},
				{
					"name": "Me Managed Devices List Device Configuration States",
					"value": "Me Managed Devices List Device Configuration States",
					"action": "Get deviceConfigurationStates from me",
					"description": "Device configuration states for this device.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceConfigurationStates"
						}
					}
				},
				{
					"name": "Me Managed Devices Create Device Configuration States",
					"value": "Me Managed Devices Create Device Configuration States",
					"action": "Create new navigation property to deviceConfigurationStates for me",
					"description": "Create new navigation property to deviceConfigurationStates for me",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceConfigurationStates"
						}
					}
				},
				{
					"name": "Me Managed Devices Delete Device Configuration States",
					"value": "Me Managed Devices Delete Device Configuration States",
					"action": "Delete navigation property deviceConfigurationStates for me",
					"description": "Delete navigation property deviceConfigurationStates for me",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceConfigurationStates/{{$parameter[\"deviceConfigurationState-id\"]}}"
						}
					}
				},
				{
					"name": "Me Managed Devices Get Device Configuration States",
					"value": "Me Managed Devices Get Device Configuration States",
					"action": "Get deviceConfigurationStates from me",
					"description": "Device configuration states for this device.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceConfigurationStates/{{$parameter[\"deviceConfigurationState-id\"]}}"
						}
					}
				},
				{
					"name": "Me Managed Devices Update Device Configuration States",
					"value": "Me Managed Devices Update Device Configuration States",
					"action": "Update the navigation property deviceConfigurationStates in me",
					"description": "Update the navigation property deviceConfigurationStates in me",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/deviceConfigurationStates/{{$parameter[\"deviceConfigurationState-id\"]}}"
						}
					}
				},
				{
					"name": "Me Managed Devices List Users",
					"value": "Me Managed Devices List Users",
					"action": "Get users from me",
					"description": "The primary users associated with the managed device.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/managedDevices/{{$parameter[\"managedDevice-id\"]}}/users"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /me/managedDevices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me List Managed Devices"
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
						"Me Managed Device"
					],
					"operation": [
						"Me List Managed Devices"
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
						"Me Managed Device"
					],
					"operation": [
						"Me List Managed Devices"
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
						"Me Managed Device"
					],
					"operation": [
						"Me List Managed Devices"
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
						"Me Managed Device"
					],
					"operation": [
						"Me List Managed Devices"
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
						"Me Managed Device"
					],
					"operation": [
						"Me List Managed Devices"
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
						"Me Managed Device"
					],
					"operation": [
						"Me List Managed Devices"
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
						"Me Managed Device"
					],
					"operation": [
						"Me List Managed Devices"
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
						"Me Managed Device"
					],
					"operation": [
						"Me List Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "POST /me/managedDevices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Create Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "POST /me/managedDevices<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Create Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "DELETE /me/managedDevices/{managedDevice-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Delete Managed Devices"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Delete Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "GET /me/managedDevices/{managedDevice-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Get Managed Devices"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Get Managed Devices"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Get Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/managedDevices/{managedDevice-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Update Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/managedDevices/{managedDevice-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Update Managed Devices"
					]
				}
			}
		},
		{
			"displayName": "DELETE /me/managedDevices/{managedDevice-id}/deviceCategory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Delete Device Category"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Delete Device Category"
					]
				}
			}
		},
		{
			"displayName": "GET /me/managedDevices/{managedDevice-id}/deviceCategory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Get Device Category"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Get Device Category"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Get Device Category"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/managedDevices/{managedDevice-id}/deviceCategory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Update Device Category"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/managedDevices/{managedDevice-id}/deviceCategory<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Update Device Category"
					]
				}
			}
		},
		{
			"displayName": "GET /me/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Compliance Policy States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Compliance Policy States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Compliance Policy States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Compliance Policy States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Compliance Policy States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Compliance Policy States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Compliance Policy States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Compliance Policy States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "POST /me/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Create Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "POST /me/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Create Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "DELETE /me/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates/{deviceCompliancePolicyState-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Delete Device Compliance Policy States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Delete Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "GET /me/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates/{deviceCompliancePolicyState-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Get Device Compliance Policy States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Get Device Compliance Policy States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Get Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates/{deviceCompliancePolicyState-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Update Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates/{deviceCompliancePolicyState-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Update Device Compliance Policy States"
					]
				}
			}
		},
		{
			"displayName": "GET /me/managedDevices/{managedDevice-id}/deviceConfigurationStates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Configuration States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Configuration States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Configuration States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Configuration States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Configuration States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Configuration States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Configuration States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Configuration States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "POST /me/managedDevices/{managedDevice-id}/deviceConfigurationStates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Create Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "POST /me/managedDevices/{managedDevice-id}/deviceConfigurationStates<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Create Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "DELETE /me/managedDevices/{managedDevice-id}/deviceConfigurationStates/{deviceConfigurationState-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Delete Device Configuration States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Delete Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "GET /me/managedDevices/{managedDevice-id}/deviceConfigurationStates/{deviceConfigurationState-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Get Device Configuration States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Get Device Configuration States"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Get Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/managedDevices/{managedDevice-id}/deviceConfigurationStates/{deviceConfigurationState-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Update Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/managedDevices/{managedDevice-id}/deviceConfigurationStates/{deviceConfigurationState-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices Update Device Configuration States"
					]
				}
			}
		},
		{
			"displayName": "GET /me/managedDevices/{managedDevice-id}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Users"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Users"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Users"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Users"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Users"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Users"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Users"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Users"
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
						"Me Managed Device"
					],
					"operation": [
						"Me Managed Devices List Users"
					]
				}
			}
		},
];
