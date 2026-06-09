import type { INodeProperties } from 'n8n-workflow';

export const directoryObjectGroupDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					]
				}
			},
			"options": [
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 221 E",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 221 E",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/{{$parameter[\"orgContact-id\"]}}/memberOf/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 221 E",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 221 E",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/{{$parameter[\"orgContact-id\"]}}/memberOf/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group Af 6 D",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group Af 6 D",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/{{$parameter[\"orgContact-id\"]}}/transitiveMemberOf/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group Af 6 D",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group Af 6 D",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/{{$parameter[\"orgContact-id\"]}}/transitiveMemberOf/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group D 49 C",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group D 49 C",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/devices/{{$parameter[\"device-id\"]}}/memberOf/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group D 49 C",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group D 49 C",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/devices/{{$parameter[\"device-id\"]}}/memberOf/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0302",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0302",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/devices/{{$parameter[\"device-id\"]}}/transitiveMemberOf/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 0302",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 0302",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/devices/{{$parameter[\"device-id\"]}}/transitiveMemberOf/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7246",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7246",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/directory/administrativeUnits/{{$parameter[\"administrativeUnit-id\"]}}/members/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 7246",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 7246",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/directory/administrativeUnits/{{$parameter[\"administrativeUnit-id\"]}}/members/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 3 Eab",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 3 Eab",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/directory/deletedItems/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 3791",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 3791",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/directory/deletedItems/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 2 Ecd",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 2 Ecd",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/directoryRoles/{{$parameter[\"directoryRole-id\"]}}/members/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 2 Ecd",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 2 Ecd",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/directoryRoles/{{$parameter[\"directoryRole-id\"]}}/members/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 22 B 6",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 22 B 6",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"group-id\"]}}/memberOf/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 22 B 6",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 22 B 6",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"group-id\"]}}/memberOf/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 277 B",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 277 B",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"group-id\"]}}/members/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 277 B",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 277 B",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"group-id\"]}}/members/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 D 08",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 D 08",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"group-id\"]}}/membersWithLicenseErrors/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 5 D 08",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 5 D 08",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"group-id\"]}}/membersWithLicenseErrors/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 A 66",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 A 66",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"group-id\"]}}/owners/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 5 A 66",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 5 A 66",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"group-id\"]}}/owners/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ba 92",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ba 92",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"group-id\"]}}/transitiveMemberOf/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group Ba 92",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group Ba 92",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"group-id\"]}}/transitiveMemberOf/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ef 6 B",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ef 6 B",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"group-id\"]}}/transitiveMembers/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group Ef 6 B",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group Ef 6 B",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"group-id\"]}}/transitiveMembers/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group F 71 C",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group F 71 C",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/memberOf/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 86 A 9",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 86 A 9",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/memberOf/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0137",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0137",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/ownedObjects/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group D 8 C 2",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group D 8 C 2",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/ownedObjects/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7 C 9 F",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7 C 9 F",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/transitiveMemberOf/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 9 Fa 0",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 9 Fa 0",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/transitiveMemberOf/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7049",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7049",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/memberOf/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 7049",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 7049",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/memberOf/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1 A 17",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1 A 17",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/ownedObjects/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 1 A 17",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 1 A 17",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/ownedObjects/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 6 B 8 A",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 6 B 8 A",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/transitiveMemberOf/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 6 B 8 A",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 6 B 8 A",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/transitiveMemberOf/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 9623",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 9623",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/memberOf/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 9623",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 9623",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/memberOf/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1681",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1681",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/ownedObjects/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 1681",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group 1681",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/ownedObjects/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group E 891",
					"value": "Get Microsoft Graph Directory Object Items As Microsoft Graph Group E 891",
					"action": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"description": "Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/transitiveMemberOf/microsoft.graph.group"
						}
					}
				},
				{
					"name": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group E 891",
					"value": "Get Microsoft Graph Directory Object Item As Microsoft Graph Group E 891",
					"action": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"description": "Get the item of type microsoft.graph.directoryObject as microsoft.graph.group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/transitiveMemberOf/{{$parameter[\"directoryObject-id\"]}}/microsoft.graph.group"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /contacts/{orgContact-id}/memberOf/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 221 E"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 221 E"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 221 E"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 221 E"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 221 E"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 221 E"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 221 E"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 221 E"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 221 E"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 221 E"
					]
				}
			}
		},
		{
			"displayName": "GET /contacts/{orgContact-id}/memberOf/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 221 E"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 221 E"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 221 E"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 221 E"
					]
				}
			}
		},
		{
			"displayName": "GET /contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Af 6 D"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Af 6 D"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Af 6 D"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Af 6 D"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Af 6 D"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Af 6 D"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Af 6 D"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Af 6 D"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Af 6 D"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Af 6 D"
					]
				}
			}
		},
		{
			"displayName": "GET /contacts/{orgContact-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group Af 6 D"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group Af 6 D"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group Af 6 D"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group Af 6 D"
					]
				}
			}
		},
		{
			"displayName": "GET /devices/{device-id}/memberOf/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group D 49 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group D 49 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group D 49 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group D 49 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group D 49 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group D 49 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group D 49 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group D 49 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group D 49 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group D 49 C"
					]
				}
			}
		},
		{
			"displayName": "GET /devices/{device-id}/memberOf/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group D 49 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group D 49 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group D 49 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group D 49 C"
					]
				}
			}
		},
		{
			"displayName": "GET /devices/{device-id}/transitiveMemberOf/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0302"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0302"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0302"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0302"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0302"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0302"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0302"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0302"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0302"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0302"
					]
				}
			}
		},
		{
			"displayName": "GET /devices/{device-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 0302"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 0302"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 0302"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 0302"
					]
				}
			}
		},
		{
			"displayName": "GET /directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7246"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7246"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7246"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7246"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7246"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7246"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7246"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7246"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7246"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7246"
					]
				}
			}
		},
		{
			"displayName": "GET /directory/administrativeUnits/{administrativeUnit-id}/members/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 7246"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 7246"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 7246"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 7246"
					]
				}
			}
		},
		{
			"displayName": "GET /directory/deletedItems/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 3 Eab"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 3 Eab"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 3 Eab"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 3 Eab"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 3 Eab"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 3 Eab"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 3 Eab"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 3 Eab"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 3 Eab"
					]
				}
			}
		},
		{
			"displayName": "GET /directory/deletedItems/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 3791"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 3791"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 3791"
					]
				}
			}
		},
		{
			"displayName": "GET /directoryRoles/{directoryRole-id}/members/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 2 Ecd"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 2 Ecd"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 2 Ecd"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 2 Ecd"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 2 Ecd"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 2 Ecd"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 2 Ecd"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 2 Ecd"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 2 Ecd"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 2 Ecd"
					]
				}
			}
		},
		{
			"displayName": "GET /directoryRoles/{directoryRole-id}/members/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 2 Ecd"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 2 Ecd"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 2 Ecd"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 2 Ecd"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{group-id}/memberOf/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 22 B 6"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 22 B 6"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 22 B 6"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 22 B 6"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 22 B 6"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 22 B 6"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 22 B 6"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 22 B 6"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 22 B 6"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 22 B 6"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{group-id}/memberOf/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 22 B 6"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 22 B 6"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 22 B 6"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 22 B 6"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{group-id}/members/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 277 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 277 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 277 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 277 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 277 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 277 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 277 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 277 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 277 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 277 B"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{group-id}/members/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 277 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 277 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 277 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 277 B"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{group-id}/membersWithLicenseErrors/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 D 08"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 D 08"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 D 08"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 D 08"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 D 08"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 D 08"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 D 08"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 D 08"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 D 08"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 D 08"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{group-id}/membersWithLicenseErrors/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 5 D 08"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 5 D 08"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 5 D 08"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 5 D 08"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{group-id}/owners/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 A 66"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 A 66"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 A 66"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 A 66"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 A 66"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 A 66"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 A 66"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 A 66"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 A 66"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 5 A 66"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{group-id}/owners/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 5 A 66"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 5 A 66"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 5 A 66"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 5 A 66"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{group-id}/transitiveMemberOf/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ba 92"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ba 92"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ba 92"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ba 92"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ba 92"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ba 92"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ba 92"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ba 92"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ba 92"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ba 92"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{group-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group Ba 92"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group Ba 92"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group Ba 92"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group Ba 92"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{group-id}/transitiveMembers/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ef 6 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ef 6 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ef 6 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ef 6 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ef 6 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ef 6 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ef 6 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ef 6 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ef 6 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group Ef 6 B"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{group-id}/transitiveMembers/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group Ef 6 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group Ef 6 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group Ef 6 B"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group Ef 6 B"
					]
				}
			}
		},
		{
			"displayName": "GET /me/memberOf/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group F 71 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group F 71 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group F 71 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group F 71 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group F 71 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group F 71 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group F 71 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group F 71 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group F 71 C"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group F 71 C"
					]
				}
			}
		},
		{
			"displayName": "GET /me/memberOf/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 86 A 9"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 86 A 9"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 86 A 9"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 86 A 9"
					]
				}
			}
		},
		{
			"displayName": "GET /me/ownedObjects/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0137"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0137"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0137"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0137"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0137"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0137"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0137"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0137"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0137"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 0137"
					]
				}
			}
		},
		{
			"displayName": "GET /me/ownedObjects/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group D 8 C 2"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group D 8 C 2"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group D 8 C 2"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group D 8 C 2"
					]
				}
			}
		},
		{
			"displayName": "GET /me/transitiveMemberOf/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7 C 9 F"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7 C 9 F"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7 C 9 F"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7 C 9 F"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7 C 9 F"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7 C 9 F"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7 C 9 F"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7 C 9 F"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7 C 9 F"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7 C 9 F"
					]
				}
			}
		},
		{
			"displayName": "GET /me/transitiveMemberOf/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 9 Fa 0"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 9 Fa 0"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 9 Fa 0"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 9 Fa 0"
					]
				}
			}
		},
		{
			"displayName": "GET /servicePrincipals/{servicePrincipal-id}/memberOf/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7049"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7049"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7049"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7049"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7049"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7049"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7049"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7049"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7049"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 7049"
					]
				}
			}
		},
		{
			"displayName": "GET /servicePrincipals/{servicePrincipal-id}/memberOf/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 7049"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 7049"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 7049"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 7049"
					]
				}
			}
		},
		{
			"displayName": "GET /servicePrincipals/{servicePrincipal-id}/ownedObjects/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1 A 17"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1 A 17"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1 A 17"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1 A 17"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1 A 17"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1 A 17"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1 A 17"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1 A 17"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1 A 17"
					]
				}
			}
		},
		{
			"displayName": "GET /servicePrincipals/{servicePrincipal-id}/ownedObjects/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 1 A 17"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 1 A 17"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 1 A 17"
					]
				}
			}
		},
		{
			"displayName": "GET /servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 6 B 8 A"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 6 B 8 A"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 6 B 8 A"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 6 B 8 A"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 6 B 8 A"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 6 B 8 A"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 6 B 8 A"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 6 B 8 A"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 6 B 8 A"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 6 B 8 A"
					]
				}
			}
		},
		{
			"displayName": "GET /servicePrincipals/{servicePrincipal-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 6 B 8 A"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 6 B 8 A"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 6 B 8 A"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 6 B 8 A"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/memberOf/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 9623"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 9623"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 9623"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 9623"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 9623"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 9623"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 9623"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 9623"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 9623"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 9623"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/memberOf/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 9623"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 9623"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 9623"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 9623"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/ownedObjects/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1681"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1681"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1681"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1681"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1681"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1681"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1681"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1681"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1681"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group 1681"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/ownedObjects/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 1681"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 1681"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 1681"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group 1681"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/transitiveMemberOf/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group E 891"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group E 891"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group E 891"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group E 891"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group E 891"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group E 891"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group E 891"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group E 891"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group E 891"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Items As Microsoft Graph Group E 891"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group E 891"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group E 891"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group E 891"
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
						"Directory Object Group"
					],
					"operation": [
						"Get Microsoft Graph Directory Object Item As Microsoft Graph Group E 891"
					]
				}
			}
		},
];
