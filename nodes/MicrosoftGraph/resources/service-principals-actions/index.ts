import type { INodeProperties } from 'n8n-workflow';

export const servicePrincipalsActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					]
				}
			},
			"options": [
				{
					"name": "Service Principals Get Available Extension Properties",
					"value": "Service Principals Get Available Extension Properties",
					"action": "Invoke action getAvailableExtensionProperties",
					"description": "Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/microsoft.graph.getAvailableExtensionProperties"
						}
					}
				},
				{
					"name": "Service Principals Get By Ids",
					"value": "Service Principals Get By Ids",
					"action": "Invoke action getByIds",
					"description": "Return the directory objects specified in a list of IDs. Some common uses for this function are to:",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/microsoft.graph.getByIds"
						}
					}
				},
				{
					"name": "Service Principals Validate Properties",
					"value": "Service Principals Validate Properties",
					"action": "Invoke action validateProperties",
					"description": "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/microsoft.graph.validateProperties"
						}
					}
				},
				{
					"name": "Service Principals Service Principal Add Key",
					"value": "Service Principals Service Principal Add Key",
					"action": "Invoke action addKey",
					"description": "Adds a key credential to a servicePrincipal. This method along with removeKey can be used by a servicePrincipal to automate rolling its expiring keys. As part of the request validation for this method, a proof of possession of an existing key is verified before the action can be performed.  ServicePrincipals that don’t have any existing valid certificates (i.e.: no certificates have been added yet, or all certificates have expired), won’t be able to use this service action. Update servicePrincipal can be used to perform an update instead.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/microsoft.graph.addKey"
						}
					}
				},
				{
					"name": "Service Principals Service Principal Add Password",
					"value": "Service Principals Service Principal Add Password",
					"action": "Invoke action addPassword",
					"description": "Add a strong password or secret to a servicePrincipal object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/microsoft.graph.addPassword"
						}
					}
				},
				{
					"name": "Service Principals Service Principal Add Token Signing Certificate",
					"value": "Service Principals Service Principal Add Token Signing Certificate",
					"action": "Invoke action addTokenSigningCertificate",
					"description": "Create a self-signed signing certificate and return a selfSignedCertificate object, which is the public part of the generated certificate.  The self-signed signing certificate is composed of the following objects, which are added to the servicePrincipal: \n+ The keyCredentials object with the following objects:\n    + A private key object with **usage** set to `Sign`.\n    + A public key object with **usage** set to `Verify`.\n+ The passwordCredentials object.  All the objects have the same value of **customKeyIdentifier**. The **passwordCredential** is used to open the PFX file (private key). It and the associated private key object have the same value of **keyId**. When set during creation through the **displayName** property, the subject of the certificate cannot be updated. The **startDateTime** is set to the same time the certificate is created using the action. The **endDateTime** can be up to three years after the certificate is created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/microsoft.graph.addTokenSigningCertificate"
						}
					}
				},
				{
					"name": "Service Principals Service Principal Check Member Groups",
					"value": "Service Principals Service Principal Check Member Groups",
					"action": "Invoke action checkMemberGroups",
					"description": "Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/microsoft.graph.checkMemberGroups"
						}
					}
				},
				{
					"name": "Service Principals Service Principal Check Member Objects",
					"value": "Service Principals Service Principal Check Member Objects",
					"action": "Invoke action checkMemberObjects",
					"description": "Invoke action checkMemberObjects",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/microsoft.graph.checkMemberObjects"
						}
					}
				},
				{
					"name": "Service Principals Service Principal Get Member Groups",
					"value": "Service Principals Service Principal Get Member Groups",
					"action": "Invoke action getMemberGroups",
					"description": "Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/microsoft.graph.getMemberGroups"
						}
					}
				},
				{
					"name": "Service Principals Service Principal Get Member Objects",
					"value": "Service Principals Service Principal Get Member Objects",
					"action": "Invoke action getMemberObjects",
					"description": "Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/microsoft.graph.getMemberObjects"
						}
					}
				},
				{
					"name": "Service Principals Service Principal Remove Key",
					"value": "Service Principals Service Principal Remove Key",
					"action": "Invoke action removeKey",
					"description": "Remove a key credential from a servicePrincipal. This method along with addKey can be used by a servicePrincipal to automate rolling its expiring keys. As part of the request validation for this method, a proof of possession of an existing key is verified before the action can be performed.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/microsoft.graph.removeKey"
						}
					}
				},
				{
					"name": "Service Principals Service Principal Remove Password",
					"value": "Service Principals Service Principal Remove Password",
					"action": "Invoke action removePassword",
					"description": "Remove a password from a servicePrincipal object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/microsoft.graph.removePassword"
						}
					}
				},
				{
					"name": "Service Principals Service Principal Restore",
					"value": "Service Principals Service Principal Restore",
					"action": "Invoke action restore",
					"description": "Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/servicePrincipals/{{$parameter[\"servicePrincipal-id\"]}}/microsoft.graph.restore"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /servicePrincipals/microsoft.graph.getAvailableExtensionProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Get Available Extension Properties"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Get Available Extension Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /servicePrincipals/microsoft.graph.getByIds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Get By Ids"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Get By Ids"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "POST /servicePrincipals/microsoft.graph.validateProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Validate Properties"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Validate Properties"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Validate Properties"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Validate Properties"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /servicePrincipals/{servicePrincipal-id}/microsoft.graph.addKey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Add Key"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Add Key"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Add Key"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Add Key"
					]
				}
			}
		},
		{
			"displayName": "POST /servicePrincipals/{servicePrincipal-id}/microsoft.graph.addPassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Add Password"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Add Password"
					]
				}
			}
		},
		{
			"displayName": "POST /servicePrincipals/{servicePrincipal-id}/microsoft.graph.addTokenSigningCertificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Add Token Signing Certificate"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Add Token Signing Certificate"
					]
				}
			}
		},
		{
			"displayName": "End Date Time",
			"name": "endDateTime",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "endDateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Add Token Signing Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /servicePrincipals/{servicePrincipal-id}/microsoft.graph.checkMemberGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Check Member Groups"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Check Member Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /servicePrincipals/{servicePrincipal-id}/microsoft.graph.checkMemberObjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Check Member Objects"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Check Member Objects"
					]
				}
			}
		},
		{
			"displayName": "POST /servicePrincipals/{servicePrincipal-id}/microsoft.graph.getMemberGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Get Member Groups"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Get Member Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /servicePrincipals/{servicePrincipal-id}/microsoft.graph.getMemberObjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Get Member Objects"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Get Member Objects"
					]
				}
			}
		},
		{
			"displayName": "POST /servicePrincipals/{servicePrincipal-id}/microsoft.graph.removeKey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Remove Key"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Remove Key"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Remove Key"
					]
				}
			}
		},
		{
			"displayName": "POST /servicePrincipals/{servicePrincipal-id}/microsoft.graph.removePassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Remove Password"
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
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Remove Password"
					]
				}
			}
		},
		{
			"displayName": "POST /servicePrincipals/{servicePrincipal-id}/microsoft.graph.restore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals Actions"
					],
					"operation": [
						"Service Principals Service Principal Restore"
					]
				}
			}
		},
];
