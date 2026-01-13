namespace HisabPro.DAL.AccEntities
{
    using System;
    using System.Collections.Generic;
    using System.ComponentModel.DataAnnotations;
    using System.ComponentModel.DataAnnotations.Schema;

    public  class PartyTypeDto
    {
        public int PartyTypeId { get; set; }
        public string TypeName { get; set; } = string.Empty;

        
    }
}