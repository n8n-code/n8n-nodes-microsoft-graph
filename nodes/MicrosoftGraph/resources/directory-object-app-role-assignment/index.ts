import type { INodeProperties } from 'n8n-workflow';

export const directoryObjectAppRoleAssignmentDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					]
				}
			},
			"options": [
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 9 Cf 8",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 9 Cf 8",
					"action": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/owners/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 9 Cf 8",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 9 Cf 8",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/owners/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 73 A 3",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 73 A 3",
					"action": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/devices/{{$parameter[\"device-id\"]}}/registeredOwners/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 73 A 3",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 73 A 3",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/devices/{{$parameter[\"device-id\"]}}/registeredOwners/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment Eeb 6",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment Eeb 6",
					"action": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/devices/{{$parameter[\"device-id\"]}}/registeredUsers/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment Eeb 6",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment Eeb 6",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/devices/{{$parameter[\"device-id\"]}}/registeredUsers/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 8292",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 8292",
					"action": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/ownedDevices/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 6981",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 6981",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/ownedDevices/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 1 D 31",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 1 D 31",
					"action": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/registeredDevices/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 0 C 11",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 0 C 11",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/registeredDevices/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 7 A 2 C",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 7 A 2 C",
					"action": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/ownedObjects/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 7 A 2 C",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 7 A 2 C",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/ownedObjects/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 5442",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 5442",
					"action": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/owners/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 5442",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 5442",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/owners/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment D 7 E 9",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment D 7 E 9",
					"action": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/ownedDevices/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment D 7 E 9",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment D 7 E 9",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/ownedDevices/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment F 259",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment F 259",
					"action": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/registeredDevices/microsoft.graph.appRoleAssignment"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment F 259",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment F 259",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/registeredDevices/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.appRoleAssignment"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /applications/{application-id}/owners/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 9 Cf 8"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 9 Cf 8"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 9 Cf 8"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 9 Cf 8"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 9 Cf 8"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 9 Cf 8"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 9 Cf 8"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 9 Cf 8"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 9 Cf 8"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 9 Cf 8"
					]
				}
			}
		},
		{
			"displayName": "GET /applications/{application-id}/owners/{directoryObject-id}/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 9 Cf 8"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 9 Cf 8"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 9 Cf 8"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 9 Cf 8"
					]
				}
			}
		},
		{
			"displayName": "GET /devices/{device-id}/registeredOwners/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 73 A 3"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 73 A 3"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 73 A 3"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 73 A 3"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 73 A 3"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 73 A 3"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 73 A 3"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 73 A 3"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 73 A 3"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 73 A 3"
					]
				}
			}
		},
		{
			"displayName": "GET /devices/{device-id}/registeredOwners/{directoryObject-id}/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 73 A 3"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 73 A 3"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 73 A 3"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 73 A 3"
					]
				}
			}
		},
		{
			"displayName": "GET /devices/{device-id}/registeredUsers/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment Eeb 6"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment Eeb 6"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment Eeb 6"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment Eeb 6"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment Eeb 6"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment Eeb 6"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment Eeb 6"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment Eeb 6"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment Eeb 6"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment Eeb 6"
					]
				}
			}
		},
		{
			"displayName": "GET /devices/{device-id}/registeredUsers/{directoryObject-id}/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment Eeb 6"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment Eeb 6"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment Eeb 6"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment Eeb 6"
					]
				}
			}
		},
		{
			"displayName": "GET /me/ownedDevices/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 8292"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 8292"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 8292"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 8292"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 8292"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 8292"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 8292"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 8292"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 8292"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 8292"
					]
				}
			}
		},
		{
			"displayName": "GET /me/ownedDevices/{directoryObject-id}/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 6981"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 6981"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 6981"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 6981"
					]
				}
			}
		},
		{
			"displayName": "GET /me/registeredDevices/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 1 D 31"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 1 D 31"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 1 D 31"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 1 D 31"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 1 D 31"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 1 D 31"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 1 D 31"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 1 D 31"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 1 D 31"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 1 D 31"
					]
				}
			}
		},
		{
			"displayName": "GET /me/registeredDevices/{directoryObject-id}/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 0 C 11"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 0 C 11"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 0 C 11"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 0 C 11"
					]
				}
			}
		},
		{
			"displayName": "GET /servicePrincipals/{servicePrincipal-id}/ownedObjects/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 7 A 2 C"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 7 A 2 C"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 7 A 2 C"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 7 A 2 C"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 7 A 2 C"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 7 A 2 C"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 7 A 2 C"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 7 A 2 C"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 7 A 2 C"
					]
				}
			}
		},
		{
			"displayName": "GET /servicePrincipals/{servicePrincipal-id}/ownedObjects/{directoryObject-id}/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 7 A 2 C"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 7 A 2 C"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 7 A 2 C"
					]
				}
			}
		},
		{
			"displayName": "GET /servicePrincipals/{servicePrincipal-id}/owners/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 5442"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 5442"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 5442"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 5442"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 5442"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 5442"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 5442"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 5442"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 5442"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment 5442"
					]
				}
			}
		},
		{
			"displayName": "GET /servicePrincipals/{servicePrincipal-id}/owners/{directoryObject-id}/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 5442"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 5442"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 5442"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment 5442"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/ownedDevices/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment D 7 E 9"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment D 7 E 9"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment D 7 E 9"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment D 7 E 9"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment D 7 E 9"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment D 7 E 9"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment D 7 E 9"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment D 7 E 9"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment D 7 E 9"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment D 7 E 9"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/ownedDevices/{directoryObject-id}/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment D 7 E 9"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment D 7 E 9"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment D 7 E 9"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment D 7 E 9"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/registeredDevices/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment F 259"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment F 259"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment F 259"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment F 259"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment F 259"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment F 259"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment F 259"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment F 259"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment F 259"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph App Role Assignment F 259"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/registeredDevices/{directoryObject-id}/microsoft.graph.appRoleAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment F 259"
					]
				}
			}
		},
		{
			"displayName": "Consistency Level",
			"name": "ConsistencyLevel",
			"description": "Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"ConsistencyLevel": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment F 259"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment F 259"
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
						"Directory Object App Role Assignment"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph App Role Assignment F 259"
					]
				}
			}
		},
];
