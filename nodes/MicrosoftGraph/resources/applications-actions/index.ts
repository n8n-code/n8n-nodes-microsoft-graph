import type { INodeProperties } from 'n8n-workflow';

export const applicationsActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					]
				}
			},
			"options": [
				{
					"name": "Applications Get Available Extension Properties",
					"value": "Applications Get Available Extension Properties",
					"action": "Invoke action getAvailableExtensionProperties",
					"description": "Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/microsoft.graph.getAvailableExtensionProperties"
						}
					}
				},
				{
					"name": "Applications Get By Ids",
					"value": "Applications Get By Ids",
					"action": "Invoke action getByIds",
					"description": "Return the directory objects specified in a list of IDs. Some common uses for this function are to:",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/microsoft.graph.getByIds"
						}
					}
				},
				{
					"name": "Applications Validate Properties",
					"value": "Applications Validate Properties",
					"action": "Invoke action validateProperties",
					"description": "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/microsoft.graph.validateProperties"
						}
					}
				},
				{
					"name": "Applications Application Add Key",
					"value": "Applications Application Add Key",
					"action": "Invoke action addKey",
					"description": "Add a key credential to an application. This method, along with removeKey can be used by an application to automate rolling its expiring keys. As part of the request validation for this method, a proof of possession of an existing key is verified before the action can be performed.  Applications that don’t have any existing valid certificates (no certificates have been added yet, or all certificates have expired), won’t be able to use this service action. You can use the Update application operation to perform an update instead.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/microsoft.graph.addKey"
						}
					}
				},
				{
					"name": "Applications Application Add Password",
					"value": "Applications Application Add Password",
					"action": "Invoke action addPassword",
					"description": "Adds a strong password or secret to an application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/microsoft.graph.addPassword"
						}
					}
				},
				{
					"name": "Applications Application Check Member Groups",
					"value": "Applications Application Check Member Groups",
					"action": "Invoke action checkMemberGroups",
					"description": "Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/microsoft.graph.checkMemberGroups"
						}
					}
				},
				{
					"name": "Applications Application Check Member Objects",
					"value": "Applications Application Check Member Objects",
					"action": "Invoke action checkMemberObjects",
					"description": "Invoke action checkMemberObjects",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/microsoft.graph.checkMemberObjects"
						}
					}
				},
				{
					"name": "Applications Application Get Member Groups",
					"value": "Applications Application Get Member Groups",
					"action": "Invoke action getMemberGroups",
					"description": "Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/microsoft.graph.getMemberGroups"
						}
					}
				},
				{
					"name": "Applications Application Get Member Objects",
					"value": "Applications Application Get Member Objects",
					"action": "Invoke action getMemberObjects",
					"description": "Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/microsoft.graph.getMemberObjects"
						}
					}
				},
				{
					"name": "Applications Application Remove Key",
					"value": "Applications Application Remove Key",
					"action": "Invoke action removeKey",
					"description": "Remove a key credential from an application. This method along with addKey can be used by an application to automate rolling its expiring keys. As part of the request validation for this method, a proof of possession of an existing key is verified before the action can be performed.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/microsoft.graph.removeKey"
						}
					}
				},
				{
					"name": "Applications Application Remove Password",
					"value": "Applications Application Remove Password",
					"action": "Invoke action removePassword",
					"description": "Remove a password from an application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/microsoft.graph.removePassword"
						}
					}
				},
				{
					"name": "Applications Application Restore",
					"value": "Applications Application Restore",
					"action": "Invoke action restore",
					"description": "Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/microsoft.graph.restore"
						}
					}
				},
				{
					"name": "Applications Application Set Verified Publisher",
					"value": "Applications Application Set Verified Publisher",
					"action": "Invoke action setVerifiedPublisher",
					"description": "Set the verifiedPublisher on an application. For more information, including prerequisites to setting a verified publisher, see Publisher verification.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/microsoft.graph.setVerifiedPublisher"
						}
					}
				},
				{
					"name": "Applications Application Unset Verified Publisher",
					"value": "Applications Application Unset Verified Publisher",
					"action": "Invoke action unsetVerifiedPublisher",
					"description": "Unset the verifiedPublisher previously set on an application, removing all verified publisher properties. For more information, see Publisher verification.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"application-id\"]}}/microsoft.graph.unsetVerifiedPublisher"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /applications/microsoft.graph.getAvailableExtensionProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Get Available Extension Properties"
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
						"Applications Actions"
					],
					"operation": [
						"Applications Get Available Extension Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/microsoft.graph.getByIds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Get By Ids"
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
						"Applications Actions"
					],
					"operation": [
						"Applications Get By Ids"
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
						"Applications Actions"
					],
					"operation": [
						"Applications Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/microsoft.graph.validateProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Validate Properties"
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
						"Applications Actions"
					],
					"operation": [
						"Applications Validate Properties"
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
						"Applications Actions"
					],
					"operation": [
						"Applications Validate Properties"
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
						"Applications Actions"
					],
					"operation": [
						"Applications Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "On Behalf Of User Id",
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
						"Applications Actions"
					],
					"operation": [
						"Applications Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{application-id}/microsoft.graph.addKey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Add Key"
					]
				}
			}
		},
		{
			"displayName": "Key Credential",
			"name": "keyCredential",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "keyCredential",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Add Key"
					]
				}
			}
		},
		{
			"displayName": "Password Credential",
			"name": "passwordCredential",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "passwordCredential",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Add Key"
					]
				}
			}
		},
		{
			"displayName": "Proof",
			"name": "proof",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "proof",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Add Key"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{application-id}/microsoft.graph.addPassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Add Password"
					]
				}
			}
		},
		{
			"displayName": "Password Credential",
			"name": "passwordCredential",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "passwordCredential",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Add Password"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{application-id}/microsoft.graph.checkMemberGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Check Member Groups"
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
						"Applications Actions"
					],
					"operation": [
						"Applications Application Check Member Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{application-id}/microsoft.graph.checkMemberObjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Check Member Objects"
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
						"Applications Actions"
					],
					"operation": [
						"Applications Application Check Member Objects"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{application-id}/microsoft.graph.getMemberGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Get Member Groups"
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
						"Applications Actions"
					],
					"operation": [
						"Applications Application Get Member Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{application-id}/microsoft.graph.getMemberObjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Get Member Objects"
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
						"Applications Actions"
					],
					"operation": [
						"Applications Application Get Member Objects"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{application-id}/microsoft.graph.removeKey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Remove Key"
					]
				}
			}
		},
		{
			"displayName": "Key Id",
			"name": "keyId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "keyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Remove Key"
					]
				}
			}
		},
		{
			"displayName": "Proof",
			"name": "proof",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "proof",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Remove Key"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{application-id}/microsoft.graph.removePassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Remove Password"
					]
				}
			}
		},
		{
			"displayName": "Key Id",
			"name": "keyId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "keyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Remove Password"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{application-id}/microsoft.graph.restore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Restore"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{application-id}/microsoft.graph.setVerifiedPublisher",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Set Verified Publisher"
					]
				}
			}
		},
		{
			"displayName": "Verified Publisher Id",
			"name": "verifiedPublisherId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "verifiedPublisherId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Set Verified Publisher"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{application-id}/microsoft.graph.unsetVerifiedPublisher",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Applications Actions"
					],
					"operation": [
						"Applications Application Unset Verified Publisher"
					]
				}
			}
		},
];
