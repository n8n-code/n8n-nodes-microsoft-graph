import type { INodeProperties } from 'n8n-workflow';

export const directoryRoleTemplatesActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					]
				}
			},
			"options": [
				{
					"name": "Directory Role Templates Get Available Extension Properties",
					"value": "Directory Role Templates Get Available Extension Properties",
					"action": "Invoke action getAvailableExtensionProperties",
					"description": "Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/directoryRoleTemplates/microsoft.graph.getAvailableExtensionProperties"
						}
					}
				},
				{
					"name": "Directory Role Templates Get By Ids",
					"value": "Directory Role Templates Get By Ids",
					"action": "Invoke action getByIds",
					"description": "Return the directory objects specified in a list of IDs. Some common uses for this function are to:",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/directoryRoleTemplates/microsoft.graph.getByIds"
						}
					}
				},
				{
					"name": "Directory Role Templates Validate Properties",
					"value": "Directory Role Templates Validate Properties",
					"action": "Invoke action validateProperties",
					"description": "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/directoryRoleTemplates/microsoft.graph.validateProperties"
						}
					}
				},
				{
					"name": "Directory Role Templates Directory Role Template Check Member Groups",
					"value": "Directory Role Templates Directory Role Template Check Member Groups",
					"action": "Invoke action checkMemberGroups",
					"description": "Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/directoryRoleTemplates/{{$parameter[\"directoryRoleTemplate-id\"]}}/microsoft.graph.checkMemberGroups"
						}
					}
				},
				{
					"name": "Directory Role Templates Directory Role Template Check Member Objects",
					"value": "Directory Role Templates Directory Role Template Check Member Objects",
					"action": "Invoke action checkMemberObjects",
					"description": "Invoke action checkMemberObjects",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/directoryRoleTemplates/{{$parameter[\"directoryRoleTemplate-id\"]}}/microsoft.graph.checkMemberObjects"
						}
					}
				},
				{
					"name": "Directory Role Templates Directory Role Template Get Member Groups",
					"value": "Directory Role Templates Directory Role Template Get Member Groups",
					"action": "Invoke action getMemberGroups",
					"description": "Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/directoryRoleTemplates/{{$parameter[\"directoryRoleTemplate-id\"]}}/microsoft.graph.getMemberGroups"
						}
					}
				},
				{
					"name": "Directory Role Templates Directory Role Template Get Member Objects",
					"value": "Directory Role Templates Directory Role Template Get Member Objects",
					"action": "Invoke action getMemberObjects",
					"description": "Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/directoryRoleTemplates/{{$parameter[\"directoryRoleTemplate-id\"]}}/microsoft.graph.getMemberObjects"
						}
					}
				},
				{
					"name": "Directory Role Templates Directory Role Template Restore",
					"value": "Directory Role Templates Directory Role Template Restore",
					"action": "Invoke action restore",
					"description": "Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/directoryRoleTemplates/{{$parameter[\"directoryRoleTemplate-id\"]}}/microsoft.graph.restore"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /directoryRoleTemplates/microsoft.graph.getAvailableExtensionProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Get Available Extension Properties"
					]
				}
			}
		},
		{
			"displayName": "Is Synced From On Premises",
			"name": "isSyncedFromOnPremises",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "isSyncedFromOnPremises",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Get Available Extension Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /directoryRoleTemplates/microsoft.graph.getByIds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "Types",
			"name": "types",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "types",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "POST /directoryRoleTemplates/microsoft.graph.validateProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Validate Properties"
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
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "Entity Type",
			"name": "entityType",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "entityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "Mail Nickname",
			"name": "mailNickname",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "mailNickname",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "On Behalf Of User ID",
			"name": "onBehalfOfUserId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "onBehalfOfUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /directoryRoleTemplates/{directoryRoleTemplate-id}/microsoft.graph.checkMemberGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Directory Role Template Check Member Groups"
					]
				}
			}
		},
		{
			"displayName": "Group Ids",
			"name": "groupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Directory Role Template Check Member Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /directoryRoleTemplates/{directoryRoleTemplate-id}/microsoft.graph.checkMemberObjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Directory Role Template Check Member Objects"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Directory Role Template Check Member Objects"
					]
				}
			}
		},
		{
			"displayName": "POST /directoryRoleTemplates/{directoryRoleTemplate-id}/microsoft.graph.getMemberGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Directory Role Template Get Member Groups"
					]
				}
			}
		},
		{
			"displayName": "Security Enabled Only",
			"name": "securityEnabledOnly",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "securityEnabledOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Directory Role Template Get Member Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /directoryRoleTemplates/{directoryRoleTemplate-id}/microsoft.graph.getMemberObjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Directory Role Template Get Member Objects"
					]
				}
			}
		},
		{
			"displayName": "Security Enabled Only",
			"name": "securityEnabledOnly",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "securityEnabledOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Directory Role Template Get Member Objects"
					]
				}
			}
		},
		{
			"displayName": "POST /directoryRoleTemplates/{directoryRoleTemplate-id}/microsoft.graph.restore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Directory Role Templates Actions"
					],
					"operation": [
						"Directory Role Templates Directory Role Template Restore"
					]
				}
			}
		},
];
