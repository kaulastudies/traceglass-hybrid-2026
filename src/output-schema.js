// Shared output shape only. No reference answers or case-specific IDs.
export const OUTPUT_SCHEMA_VERSION = 'support-json-v1';
export const OUTPUT_SCHEMA = {
  type: 'object',
  properties: {
    status: {type:'string',enum:['resolved','unresolved','unknown']},
    action: {type:'string',enum:['none','follow_up','verify']},
    evidence: {type:'array',items:{type:'string'}}
  },
  required: ['status','action','evidence']
};
